"""Standalone stdlib publication boundary for the small public Venus site."""
import argparse
from datetime import datetime, timezone
import hashlib
import json
import math
import os
from pathlib import Path
import re

MAX_BYTES=64*1024**2
BASE={'index.html','style.css','site.js','.nojekyll','data/candidates.js','data/candidates.json','data/candidates.csv'}
SECRET=re.compile(r'(?:(?<![A-Za-z0-9])[A-Za-z]:[\\/]|/(?:home|Users)/|gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|AKIA[A-Z0-9]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----)')
# This exact cited public URL contains /home/ but is not a local home directory.
GEOLOGY_SOURCE_URL='https://www.arcgis.com/home/item.html?id=962dcfd6b5b64b21a922bc9b6c94ad78'


def need(ok,message):
    if not ok:raise ValueError(message)


def safe(path):
    path=Path(path).absolute()
    for node in [path,*path.parents]:
        if node.is_symlink() or (node.exists() and getattr(node.stat(),'st_file_attributes',0)&1024):
            raise ValueError('Symlink/reparse path prohibited')
    return path.resolve()


def small_json(path):
    need(path.is_file() and path.stat().st_size<=4*1024**2,'Missing/oversized JSON')
    with path.open('rb') as stream:return json.loads(stream.read(4*1024**2+1))


def inspect(site):
    site=safe(site);need(site.is_dir(),'Missing site directory')
    data=small_json(site/'data/candidates.json')
    need(data.get('schema')=='venus-public-showcase-v1','Public data schema differs')
    frame=data['coordinate_frame'];need(frame.get('body')=='Venus' and frame.get('radius_m')==6051000 and frame.get('earth_wgs84') is False,'Wrong public body/frame')
    cards=data['cards'];need([c['card_id'] for c in cards]==[f'card-{i:02d}' for i in range(1,36)],'Fixed35 roster differs')
    expected=set(BASE);images=[];source_ids=set()
    for card in cards:
        need(card['source_id'] not in source_ids,'Duplicate source');source_ids.add(card['source_id'])
        need(re.fullmatch(r'[a-f0-9]{64}',card['source_sha256']) is not None,'Invalid source SHA')
        need(card['physical_class'] is None and type(card['precise_registration_qualified']) is bool,'Unexpected public physical class/flag')
        need(card['look_family'] in ('left','right','stereo'),'Invalid look family')
        need(card['visual_group'] in ('compact_unresolved','extended_structure','weak_or_unresolved'),'Unknown appearance group')
        need(all(type(v) in (int,float) and math.isfinite(v) for v in [card['latitude_deg'],card['longitude_east_deg']]),'Invalid coordinate')
        need(-90<=card['latitude_deg']<=90 and 0<=card['longitude_east_deg']<360,'Coordinate convention differs')
        need(isinstance(card['native_rc'],list) and len(card['native_rc'])==2 and all(type(v) is int and v>=0 for v in card['native_rc']),'Invalid native sourcepoint')
        originals=[];seen=set()
        for context in card['contexts']:
            sid=context['source_id'];need(isinstance(sid,str) and re.fullmatch(r'[A-Za-z0-9_-]+',sid),'Invalid context ID')
            need(sid not in seen,'Duplicate context');seen.add(sid)
            need(context['look_family'] in ('left','right','stereo'),'Invalid context family')
            need(context['role'] in ('original','overlapping_native_source'),'Unexpected context role')
            if context['role']=='original':originals.append(context)
            asset=context['image_asset'];need(asset==f"assets/{card['card_id']}-{sid}.png",'Unexpected public asset path')
            need(asset not in expected,'Duplicate public asset');expected.add(asset);images.append(asset)
        need(len(originals)==1 and originals[0]['source_id']==card['source_id'] and originals[0]['look_family']==card['look_family'],'Original context binding differs')
    need(len(images)==71 and len(expected)==78,'Require71 native PNGs and78 public payload files')
    actual=set()
    root_files={name for name in expected if '/' not in name}|{'publication.json'}
    for path in site.iterdir():
        safe(path)
        if path.name in ('data','assets'):
            need(path.is_dir(),'Expected public directory')
            for child in path.iterdir():
                safe(child);need(child.is_file(),'Unexpected nested public directory')
                actual.add(child.relative_to(site).as_posix())
        else:
            need(path.name in root_files and path.is_file(),'Unexpected public root entry')
            actual.add(path.name)
    need(actual in (expected,expected|{'publication.json'}),'Unexpected or missing public file')
    records=[];total=0
    for relative in sorted(expected):
        path=safe(site/relative);stat=path.stat();total+=stat.st_size
        need(total<=MAX_BYTES,'Public site exceeds64MiB cap')
        with path.open('rb') as stream:raw=stream.read(MAX_BYTES+1)
        after=path.stat();need(len(raw)==stat.st_size and (stat.st_size,stat.st_mtime_ns)==(after.st_size,after.st_mtime_ns),'File changed during verification')
        if relative.endswith('.png'):need(raw.startswith(b'\x89PNG\r\n\x1a\n'),'Asset is not PNG')
        else:need(SECRET.search(raw.decode('utf-8').replace(GEOLOGY_SOURCE_URL,'')) is None,'Private path or secret in public text: '+relative)
        records.append(dict(path=relative,bytes=len(raw),sha256=hashlib.sha256(raw).hexdigest()))
    script=(site/'data/candidates.js').read_text(encoding='utf-8')
    prefix='window.VENUS_DATA = ';need(script.startswith(prefix) and script.rstrip().endswith(';'),'Invalid public JS envelope')
    need(json.loads(script[len(prefix):].strip()[:-1])==data,'Public JSON/JS disagree')
    return records,total


def build_manifest(site):
    records,total=inspect(site)
    return dict(schema='venus-publication-v1',at_utc=datetime.now(timezone.utc).isoformat(),card_count=35,
        payload_file_count=78,payload_bytes=total,files=records)


def verify_site(site):
    site=safe(site);manifest=small_json(site/'publication.json')
    need(manifest.get('schema')=='venus-publication-v1' and manifest.get('card_count')==35 and manifest.get('payload_file_count')==78,'Publication manifest schema differs')
    records,total=inspect(site)
    need(manifest.get('files')==records and manifest.get('payload_bytes')==total,'Publication manifest/hash mismatch')
    return manifest


def exclusive_directory(stage,target):
    if os.name=='nt':os.rename(stage,target)
    else:
        import ctypes
        libc=ctypes.CDLL(None,use_errno=True);rename=getattr(libc,'renameat2',None)
        if rename is None:raise RuntimeError('Exclusive publication requires renameat2')
        if rename(-100,os.fsencode(stage),-100,os.fsencode(target),1):
            error=ctypes.get_errno();raise OSError(error,os.strerror(error),str(target))


def publish_site(source_site,new_target):
    source=safe(source_site);target=safe(new_target);stage=target.with_name(target.name+'.part')
    if target.exists() or stage.exists():raise FileExistsError('Publication target/stage already exists')
    need(source!=target and source not in target.parents and target not in source.parents,'Publication overlaps source')
    manifest=verify_site(source) if (source/'publication.json').exists() else build_manifest(source)
    target.parent.mkdir(parents=True,exist_ok=True);safe(target.parent);stage.mkdir()
    for record in manifest['files']:
        path=safe(source/record['path'])
        with path.open('rb') as stream:raw=stream.read(MAX_BYTES+1)
        need(len(raw)==record['bytes'] and hashlib.sha256(raw).hexdigest()==record['sha256'],'Source changed during publication')
        dest=stage/record['path'];dest.parent.mkdir(parents=True,exist_ok=True)
        with dest.open('xb') as stream:stream.write(raw)
    with (stage/'publication.json').open('x',encoding='utf-8',newline='\n') as stream:json.dump(manifest,stream,indent=2);stream.write('\n')
    verify_site(stage);safe(target.parent);exclusive_directory(stage,target)
    return manifest


def _remove_verified_previous(path,manifest):
    # Only this exact accepted old site's files and empty generated directories.
    verify_site(path)
    paths=[safe(path/record['path']) for record in manifest['files']]+[safe(path/'publication.json')]
    directories=set()
    for item in paths:
        for parent in item.parents:
            if parent==path:break
            directories.add(parent)
        item.unlink()
    for directory in sorted(directories,key=lambda p:len(p.parts),reverse=True):directory.rmdir()
    path.rmdir()


def sync_site(source_site,public_checkout):
    source=safe(source_site);checkout=safe(public_checkout)
    marker=small_json(checkout/'.publication-target.json')
    need(marker=={'repository':'spskelly/venus-skylights-site'},'Wrong publication target marker')
    manifest=verify_site(source) if (source/'publication.json').exists() else build_manifest(source)
    target=safe(checkout/'site');previous=checkout/'site.previous';staged=checkout/'site.next'
    old=verify_site(target) if target.exists() else None
    if old and old['files']==manifest['files']:return False
    need(not previous.exists() and not staged.exists() and not (checkout/'site.next.part').exists(),'Prior sync requires reconciliation')
    lock=checkout/'.site-publication.lock'
    with lock.open('x',encoding='ascii') as stream:stream.write('exclusive site publication\n')
    try:
        publish_site(source,staged)
        if old:
            verify_site(target);exclusive_directory(target,previous)
        try:exclusive_directory(staged,target)
        except BaseException:
            if old and not target.exists():exclusive_directory(previous,target)
            raise
        if old:_remove_verified_previous(previous,old)
    finally:lock.unlink()
    return True


def main():
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--site',type=Path,required=True)
    args=parser.parse_args();manifest=verify_site(args.site)
    print(json.dumps(dict(verified=True,files=manifest['payload_file_count'],bytes=manifest['payload_bytes'],cards=manifest['card_count'])))


if __name__=='__main__':main()
