window.VENUS_DATA = {
  "schema": "venus-public-showcase-v1",
  "evidence_role": "AI descriptive development observations, not expert truth, probabilities or confirmed skylights.",
  "coordinate_frame": {
    "body": "Venus",
    "latitude": "planetocentric",
    "longitude": "east-positive [0,360)",
    "radius_m": 6051000,
    "source_scale_m": 75,
    "earth_wgs84": false
  },
  "summary": {
    "card_count": 35,
    "native_context_count": 71,
    "visual_groups": {
      "weak_or_unresolved": 8,
      "compact_unresolved": 11,
      "extended_structure": 16
    }
  },
  "cards": [
    {
      "card_id": "card-01",
      "source_id": "FR75S339",
      "source_sha256": "6b51963bd25312241ab7a0873f4ac076f78dae705ad7c450babf4595bf38029b",
      "look_family": "right",
      "latitude_deg": -75.86772367488413,
      "longitude_east_deg": 337.3003358759947,
      "native_rc": [
        2629,
        712
      ],
      "visual_group": "weak_or_unresolved",
      "description": "Small upright bright patch in the detail; broader line textures nearby. No bounded opening resolves.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": null,
        "followup_reason": null,
        "ordinary_alternatives": []
      },
      "contexts": [
        {
          "source_id": "FR75S339",
          "look_family": "right",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            585,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-01-FR75S339.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "outside_product_bounds",
        "inside_nominal_bounds": false,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": null,
        "shape": null,
        "usable_posts": null,
        "finite_posts": null,
        "total_posts": null,
        "elevation_min_m": null,
        "elevation_max_m": null,
        "elevation_median_m": null,
        "observation": null,
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-02",
      "source_id": "FR83S027",
      "source_sha256": "458e2514c1c5bd3a0039bf63e974f180050c1f1d4d241f62bf8bb2dd155a8d50",
      "look_family": "right",
      "latitude_deg": -82.49001269370704,
      "longitude_east_deg": 23.22527614980381,
      "native_rc": [
        689,
        79
      ],
      "visual_group": "compact_unresolved",
      "description": "Compact bright/dark form repeats in same-look overlap among many similar rounded forms; no independent opposite-look test.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": "A short bright curved/vertical segment is visible to image-right of a darker diffuse patch at the target. The pair is compact, but the dark patch fades into surrounding speckle.",
        "followup_reason": null,
        "ordinary_alternatives": [
          "A small circular or arcuate landform with asymmetric radar return.",
          "A roughness/contact boundary or short curved ridge segment.",
          "Speckle superposed on a broader weak-contrast feature."
        ]
      },
      "contexts": [
        {
          "source_id": "FR83S027",
          "look_family": "right",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            464
          ],
          "center_in_window": [
            384,
            79
          ],
          "image_asset": "assets/card-02-FR83S027.png"
        },
        {
          "source_id": "FR83S021",
          "look_family": "right",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            603
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-02-FR83S021.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "outside_product_bounds",
        "inside_nominal_bounds": false,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": null,
        "shape": null,
        "usable_posts": null,
        "finite_posts": null,
        "total_posts": null,
        "elevation_min_m": null,
        "elevation_max_m": null,
        "elevation_median_m": null,
        "observation": null,
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-03",
      "source_id": "FO21S085",
      "source_sha256": "12f9689445ceacdcc8aec03491807a05d34d0d0ceaeaa5b5f249308f71da6fb2",
      "look_family": "stereo",
      "latitude_deg": -21.465772041791055,
      "longitude_east_deg": 84.48951250093138,
      "native_rc": [
        2063,
        717
      ],
      "visual_group": "weak_or_unresolved",
      "description": "The stereo detail is a faint fleck in speckle. Available left/right neighborhoods do not establish a uniquely registered compact counterpart.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": null,
        "followup_reason": null,
        "ordinary_alternatives": []
      },
      "contexts": [
        {
          "source_id": "FO21S085",
          "look_family": "stereo",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-03-FO21S085.png"
        },
        {
          "source_id": "FL21S085",
          "look_family": "left",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-03-FL21S085.png"
        },
        {
          "source_id": "FR21S085",
          "look_family": "right",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-03-FR21S085.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "regional_context_available",
        "inside_nominal_bounds": true,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": "261cbacc8831abb9781e776f309c626486a6336937faec7025014123c8f58ca8",
        "shape": [
          33,
          33
        ],
        "usable_posts": 1089,
        "finite_posts": 1089,
        "total_posts": 1089,
        "elevation_min_m": 11257.0,
        "elevation_max_m": 11339.0,
        "elevation_median_m": 11290.0,
        "observation": "Large rectangular steps and plateaus; compact relief unqualified.",
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-04",
      "source_id": "FR51S055",
      "source_sha256": "cd0144f3afb3bc0451aeadc67e9ceffefb6abceb990c5f2b156d0798ce2d7293",
      "look_family": "right",
      "latitude_deg": -50.46515258638175,
      "longitude_east_deg": 56.74328191747675,
      "native_rc": [
        654,
        2537
      ],
      "visual_group": "extended_structure",
      "description": "The selected point lies beside a complex bright ridge and branching bands. Extended structure is a credible explanation of the response.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": null,
        "followup_reason": null,
        "ordinary_alternatives": []
      },
      "contexts": [
        {
          "source_id": "FR51S055",
          "look_family": "right",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-04-FR51S055.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "outside_product_bounds",
        "inside_nominal_bounds": false,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": null,
        "shape": null,
        "usable_posts": null,
        "finite_posts": null,
        "total_posts": null,
        "elevation_min_m": null,
        "elevation_max_m": null,
        "elevation_median_m": null,
        "observation": null,
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-05",
      "source_id": "FR75S237",
      "source_sha256": "eacb0b8cee6eed16f7546c612822f393884f01dce323e0097dca13572fe0703a",
      "look_family": "right",
      "latitude_deg": -75.2697682169018,
      "longitude_east_deg": 238.73406542958395,
      "native_rc": [
        1787,
        1694
      ],
      "visual_group": "extended_structure",
      "description": "The bright segment continues into a long narrow line through the wider context; no isolated opening is resolved.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": null,
        "followup_reason": null,
        "ordinary_alternatives": []
      },
      "contexts": [
        {
          "source_id": "FR75S237",
          "look_family": "right",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-05-FR75S237.png"
        },
        {
          "source_id": "FL75S237",
          "look_family": "left",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-05-FL75S237.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "outside_product_bounds",
        "inside_nominal_bounds": false,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": null,
        "shape": null,
        "usable_posts": null,
        "finite_posts": null,
        "total_posts": null,
        "elevation_min_m": null,
        "elevation_max_m": null,
        "elevation_median_m": null,
        "observation": null,
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-06",
      "source_id": "FL45S301",
      "source_sha256": "c3671d2473318b47895a37319a6ecf86591700cbfd035f05413dc326fd799db3",
      "look_family": "left",
      "latitude_deg": -45.604964161437294,
      "longitude_east_deg": 301.3756914716271,
      "native_rc": [
        2259,
        1521
      ],
      "visual_group": "extended_structure",
      "description": "Interconnected narrow bright structures cross the neighborhood. The selected small segment is not demonstrably an isolated pit.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": null,
        "followup_reason": null,
        "ordinary_alternatives": []
      },
      "contexts": [
        {
          "source_id": "FL45S301",
          "look_family": "left",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-06-FL45S301.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "outside_product_bounds",
        "inside_nominal_bounds": false,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": null,
        "shape": null,
        "usable_posts": null,
        "finite_posts": null,
        "total_posts": null,
        "elevation_min_m": null,
        "elevation_max_m": null,
        "elevation_median_m": null,
        "observation": null,
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-07",
      "source_id": "FR77S093",
      "source_sha256": "396596c1327b6abb999ad6af21ce2ab5b0c0075b2fe0917ef76ef567fa1201b6",
      "look_family": "right",
      "latitude_deg": -77.87340660874611,
      "longitude_east_deg": 93.840308711531,
      "native_rc": [
        2637,
        1135
      ],
      "visual_group": "weak_or_unresolved",
      "description": "Very small selected bright segment with larger rounded dark forms above it. The site is unresolved; Hurston material-envelope context requires separate consideration.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": null,
        "followup_reason": null,
        "ordinary_alternatives": []
      },
      "contexts": [
        {
          "source_id": "FR77S093",
          "look_family": "right",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            577,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-07-FR77S093.png"
        },
        {
          "source_id": "FL77S093",
          "look_family": "left",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 0,
            "missing_dn0": 16641,
            "missing_fraction": 1.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            577,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-07-FL77S093.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "outside_product_bounds",
        "inside_nominal_bounds": false,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": null,
        "shape": null,
        "usable_posts": null,
        "finite_posts": null,
        "total_posts": null,
        "elevation_min_m": null,
        "elevation_max_m": null,
        "elevation_median_m": null,
        "observation": null,
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-08",
      "source_id": "FR71S106",
      "source_sha256": "1db93fcba0f89f382a984082b73d32a0668e2bd22065c238f87989dd3bfdc5da",
      "look_family": "right",
      "latitude_deg": -70.03266460538563,
      "longitude_east_deg": 106.49344356813853,
      "native_rc": [
        45,
        1201
      ],
      "visual_group": "compact_unresolved",
      "description": "A small bright curved/elongated form appears in sparse terrain. Broader context alone cannot distinguish relief or material contrast from a depression.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 14190,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 14190,
        "shape": [
          110,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": "The original shows a small diffuse bright patch just right/below a darker patch near the nominal marker. The northern part of both fixed crops lies outside the saved source; the central visible patch is not itself in the padded area.",
        "followup_reason": null,
        "ordinary_alternatives": [
          "A small weak-contrast circular or arcuate landform.",
          "A short roughness streak or local boundary viewed obliquely.",
          "Speckle modulation of a diffuse surface patch."
        ]
      },
      "contexts": [
        {
          "source_id": "FR71S106",
          "look_family": "right",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 14190,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 14190,
            "shape": [
              110,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            430,
            769
          ],
          "center_in_window": [
            45,
            384
          ],
          "image_asset": "assets/card-08-FR71S106.png"
        },
        {
          "source_id": "FL71S106",
          "look_family": "left",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 14190,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 14190,
            "shape": [
              110,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            430,
            769
          ],
          "center_in_window": [
            45,
            384
          ],
          "image_asset": "assets/card-08-FL71S106.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "outside_product_bounds",
        "inside_nominal_bounds": false,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": null,
        "shape": null,
        "usable_posts": null,
        "finite_posts": null,
        "total_posts": null,
        "elevation_min_m": null,
        "elevation_max_m": null,
        "elevation_median_m": null,
        "observation": null,
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-09",
      "source_id": "FO73N039",
      "source_sha256": "b4b3b7ffedd7c32c80a5fdbf816fbbe313b4ce1e7b89e2b72369eaf30179c9d4",
      "look_family": "stereo",
      "latitude_deg": 72.51434401622306,
      "longitude_east_deg": 36.88654464208947,
      "native_rc": [
        2091,
        595
      ],
      "visual_group": "extended_structure",
      "description": "The stereo response sits in a branching bright line network. Its nominal right-look alternate is entirely missing data.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": null,
        "followup_reason": null,
        "ordinary_alternatives": []
      },
      "contexts": [
        {
          "source_id": "FO73N039",
          "look_family": "stereo",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-09-FO73N039.png"
        },
        {
          "source_id": "FR73N039",
          "look_family": "right",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 0,
            "missing_dn0": 16641,
            "missing_fraction": 1.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-09-FR73N039.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "regional_context_available",
        "inside_nominal_bounds": true,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": "f58ead986983f8d6df5f8e404a9b70e00262a9a9dd25546a705d87ed8eaa53e8",
        "shape": [
          33,
          33
        ],
        "usable_posts": 1089,
        "finite_posts": 1089,
        "total_posts": 1089,
        "elevation_min_m": 12744.0,
        "elevation_max_m": 12942.0,
        "elevation_median_m": 12876.0,
        "observation": "Very coarse flat regions with abrupt transitions; compact relief unqualified.",
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-10",
      "source_id": "FO23S091",
      "source_sha256": "9a8c091d893c355a16b9cdb50657d0814a4af47c07fc2b4482d6afd33bf0ec98",
      "look_family": "stereo",
      "latitude_deg": -22.352950245917196,
      "longitude_east_deg": 91.52880692658195,
      "native_rc": [
        496,
        1990
      ],
      "visual_group": "extended_structure",
      "description": "Long intersecting bright lines dominate all three look neighborhoods. Nominal center differences do not establish a cavity.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": null,
        "followup_reason": null,
        "ordinary_alternatives": []
      },
      "contexts": [
        {
          "source_id": "FO23S091",
          "look_family": "stereo",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-10-FO23S091.png"
        },
        {
          "source_id": "FL23S091",
          "look_family": "left",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-10-FL23S091.png"
        },
        {
          "source_id": "FR23S091",
          "look_family": "right",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-10-FR23S091.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "regional_context_available",
        "inside_nominal_bounds": true,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": "55c0748d71646bb26fbc50b0524e1c40ebcf18536e58280d2745160033f6520b",
        "shape": [
          33,
          33
        ],
        "usable_posts": 1089,
        "finite_posts": 1089,
        "total_posts": 1089,
        "elevation_min_m": 11394.2109375,
        "elevation_max_m": 11640.455078125,
        "elevation_median_m": 11510.220703125,
        "observation": "Broad comparatively smooth central high/gradient; no isolated compact relief resolved at the nominal marker.",
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-11",
      "source_id": "FR47S177",
      "source_sha256": "a2cc40a54c286078b3d5506c64495122a44fde94f599f25976ef1afe0f5217d8",
      "look_family": "right",
      "latitude_deg": -47.40824847587973,
      "longitude_east_deg": 176.42510755263405,
      "native_rc": [
        1982,
        426
      ],
      "visual_group": "compact_unresolved",
      "description": "A short bright/dark compact form lies among thin lines. The opposite-looking neighborhood includes a missing-data seam; precise counterpart alignment is unresolved.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": "A curved bright segment lies to image-right of a darker diffuse patch. The bright segment is compact but lacks a crisp full perimeter.",
        "followup_reason": null,
        "ordinary_alternatives": [
          "An arcuate small landform or partial rim with asymmetric return.",
          "A short curved roughness boundary.",
          "Speckle-enhanced contrast near a weak local surface feature."
        ]
      },
      "contexts": [
        {
          "source_id": "FR47S177",
          "look_family": "right",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-11-FR47S177.png"
        },
        {
          "source_id": "FL47S177",
          "look_family": "left",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16273,
            "missing_dn0": 368,
            "missing_fraction": 0.02211405564569437,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-11-FL47S177.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "outside_product_bounds",
        "inside_nominal_bounds": false,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": null,
        "shape": null,
        "usable_posts": null,
        "finite_posts": null,
        "total_posts": null,
        "elevation_min_m": null,
        "elevation_max_m": null,
        "elevation_median_m": null,
        "observation": null,
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-12",
      "source_id": "FL43S035",
      "source_sha256": "434ef6c6ffb06a18270db1e1656f8665e2bc46c46c4fb758a5f871ff5057452d",
      "look_family": "left",
      "latitude_deg": -42.550373542022534,
      "longitude_east_deg": 35.40900749926321,
      "native_rc": [
        774,
        1559
      ],
      "visual_group": "compact_unresolved",
      "description": "The response is part of several rounded curved forms in a short row. A chain-like appearance is visible, but no open aperture or subsurface connection resolves.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": "At the nominal marker a narrow bright curved segment lies to image-right of a darker patch. A second, more conspicuous compact bright/dark feature lies lower-right within the129 crop.",
        "followup_reason": null,
        "ordinary_alternatives": [
          "A member of a local chain of small circular/arcuate landforms.",
          "A bend or termination in a roughness/linear-feature network.",
          "An isolated small landform whose contrast is enhanced by speckle."
        ]
      },
      "contexts": [
        {
          "source_id": "FL43S035",
          "look_family": "left",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-12-FL43S035.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "numerically_unusable",
        "inside_nominal_bounds": true,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": "1fd70f40d67921ad2a7693614d1d1ebf2d2565a782ce2ba406acf7279c5cea98",
        "shape": [
          33,
          33
        ],
        "usable_posts": 0,
        "finite_posts": 1089,
        "total_posts": 1089,
        "elevation_min_m": null,
        "elevation_max_m": null,
        "elevation_median_m": null,
        "observation": "All posts have the same finite value 0xff7ffffd, implying nonpositive absolute radius; no usable terrain.",
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-13",
      "source_id": "FL49S160",
      "source_sha256": "67ea1f215a718403bcd88dfee577d576ed2bfd9c17d1796338a3f934c1057958",
      "look_family": "left",
      "latitude_deg": -49.91246434501913,
      "longitude_east_deg": 160.59464468123136,
      "native_rc": [
        2692,
        1456
      ],
      "visual_group": "extended_structure",
      "description": "Bright curved segments extend away from the scored point in both looks. A narrow missing seam reaches the original detail; these are not clean isolated-aperture observations.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16632,
        "missing_dn0": 9,
        "missing_fraction": 0.0005408328826392645,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": null,
        "followup_reason": null,
        "ordinary_alternatives": []
      },
      "contexts": [
        {
          "source_id": "FL49S160",
          "look_family": "left",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16632,
            "missing_dn0": 9,
            "missing_fraction": 0.0005408328826392645,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            522,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-13-FL49S160.png"
        },
        {
          "source_id": "FR49S160",
          "look_family": "right",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            522,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-13-FR49S160.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "outside_product_bounds",
        "inside_nominal_bounds": false,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": null,
        "shape": null,
        "usable_posts": null,
        "finite_posts": null,
        "total_posts": null,
        "elevation_min_m": null,
        "elevation_max_m": null,
        "elevation_median_m": null,
        "observation": null,
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-14",
      "source_id": "FR71S066",
      "source_sha256": "ff098a56edcf81367bd5dd87729fce5d9e1970c41a1edd01058e49105f0c5a21",
      "look_family": "right",
      "latitude_deg": -71.30172209162608,
      "longitude_east_deg": 65.23366431778734,
      "native_rc": [
        1832,
        622
      ],
      "visual_group": "weak_or_unresolved",
      "description": "Only a small faint return is resolved against sparse terrain, with other rounded forms around it. Insufficient local structure to identify an opening.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": null,
        "followup_reason": null,
        "ordinary_alternatives": []
      },
      "contexts": [
        {
          "source_id": "FR71S066",
          "look_family": "right",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-14-FR71S066.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "outside_product_bounds",
        "inside_nominal_bounds": false,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": null,
        "shape": null,
        "usable_posts": null,
        "finite_posts": null,
        "total_posts": null,
        "elevation_min_m": null,
        "elevation_max_m": null,
        "elevation_median_m": null,
        "observation": null,
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-15",
      "source_id": "FL47S193",
      "source_sha256": "4d63a37991841e8a855f4d275b2488ebabe86ba2fa70b33b4a33b21b6b5eb8e7",
      "look_family": "left",
      "latitude_deg": -47.94299961585681,
      "longitude_east_deg": 192.91868910412398,
      "native_rc": [
        2735,
        1075
      ],
      "visual_group": "extended_structure",
      "description": "The selected return is a bright segment in a long nearly vertical structure, repeated in opposite-looking wider terrain.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": null,
        "followup_reason": null,
        "ordinary_alternatives": []
      },
      "contexts": [
        {
          "source_id": "FL47S193",
          "look_family": "left",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            479,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-15-FL47S193.png"
        },
        {
          "source_id": "FR47S193",
          "look_family": "right",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            479,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-15-FR47S193.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "outside_product_bounds",
        "inside_nominal_bounds": false,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": null,
        "shape": null,
        "usable_posts": null,
        "finite_posts": null,
        "total_posts": null,
        "elevation_min_m": null,
        "elevation_max_m": null,
        "elevation_median_m": null,
        "observation": null,
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-16",
      "source_id": "FR57S343",
      "source_sha256": "a4adb6709981d95b34075a311b867bc449403309a7dffee9c13e105540f50a16",
      "look_family": "right",
      "latitude_deg": -57.9238280382048,
      "longitude_east_deg": 344.11464627627834,
      "native_rc": [
        2708,
        1937
      ],
      "visual_group": "weak_or_unresolved",
      "description": "The detail is weak and diffuse; broader sparse linework does not provide a bounded aperture interpretation.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": null,
        "followup_reason": null,
        "ordinary_alternatives": []
      },
      "contexts": [
        {
          "source_id": "FR57S343",
          "look_family": "right",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            506,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-16-FR57S343.png"
        },
        {
          "source_id": "FL57S343",
          "look_family": "left",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 0,
            "missing_dn0": 16641,
            "missing_fraction": 1.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            506,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-16-FL57S343.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "outside_product_bounds",
        "inside_nominal_bounds": false,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": null,
        "shape": null,
        "usable_posts": null,
        "finite_posts": null,
        "total_posts": null,
        "elevation_min_m": null,
        "elevation_max_m": null,
        "elevation_median_m": null,
        "observation": null,
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-17",
      "source_id": "FR25S189",
      "source_sha256": "e264b77a0bc0e1d9426bdb60dbcd86761fe031474ef6715060c10ecdb4d27dc8",
      "look_family": "right",
      "latitude_deg": -25.10998203777197,
      "longitude_east_deg": 188.47049927017588,
      "native_rc": [
        1562,
        618
      ],
      "visual_group": "extended_structure",
      "description": "A dense network of long curved bright lines crosses both look neighborhoods; the response occurs within that network.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": null,
        "followup_reason": null,
        "ordinary_alternatives": []
      },
      "contexts": [
        {
          "source_id": "FR25S189",
          "look_family": "right",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-17-FR25S189.png"
        },
        {
          "source_id": "FL25S189",
          "look_family": "left",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-17-FL25S189.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "outside_product_bounds",
        "inside_nominal_bounds": false,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": null,
        "shape": null,
        "usable_posts": null,
        "finite_posts": null,
        "total_posts": null,
        "elevation_min_m": null,
        "elevation_max_m": null,
        "elevation_median_m": null,
        "observation": null,
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-18",
      "source_id": "FO43S071",
      "source_sha256": "d323ac1273ba2bbc8da20229d5ff0a1316d468d1378abc192cda79b28012e070",
      "look_family": "stereo",
      "latitude_deg": -42.55960563341656,
      "longitude_east_deg": 71.39341734490246,
      "native_rc": [
        787,
        1542
      ],
      "visual_group": "extended_structure",
      "description": "Broad parallel and intersecting bands explain the local texture. Stereo and left neighborhoods share the line pattern; the nominal right location is all missing.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": null,
        "followup_reason": null,
        "ordinary_alternatives": []
      },
      "contexts": [
        {
          "source_id": "FO43S071",
          "look_family": "stereo",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-18-FO43S071.png"
        },
        {
          "source_id": "FL43S071",
          "look_family": "left",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-18-FL43S071.png"
        },
        {
          "source_id": "FR43S071",
          "look_family": "right",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 0,
            "missing_dn0": 16641,
            "missing_fraction": 1.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-18-FR43S071.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "regional_context_available",
        "inside_nominal_bounds": true,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": "ed85f5b6fee1a5c35e6e1e3581cabfaa257519c8917d7b9da23b7f1626286b3b",
        "shape": [
          33,
          33
        ],
        "usable_posts": 1089,
        "finite_posts": 1089,
        "total_posts": 1089,
        "elevation_min_m": 11654.2509765625,
        "elevation_max_m": 12096.3125,
        "elevation_median_m": 11858.4716796875,
        "observation": "Smooth broad upper high and diagonal gradient; compact relief unqualified.",
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-19",
      "source_id": "FR31S223",
      "source_sha256": "d8f16ebc9b7ba14fb72440c3155dd16ce435edf9475932492eb20cdc4d4ab98f",
      "look_family": "right",
      "latitude_deg": -30.4488216630803,
      "longitude_east_deg": 223.22989458676636,
      "native_rc": [
        631,
        1492
      ],
      "visual_group": "weak_or_unresolved",
      "description": "A small bright patch lies near curved regional linework. The opposite nominal center does not by itself establish the same physical feature.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": null,
        "followup_reason": null,
        "ordinary_alternatives": []
      },
      "contexts": [
        {
          "source_id": "FR31S223",
          "look_family": "right",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-19-FR31S223.png"
        },
        {
          "source_id": "FL31S223",
          "look_family": "left",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-19-FL31S223.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "outside_product_bounds",
        "inside_nominal_bounds": false,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": null,
        "shape": null,
        "usable_posts": null,
        "finite_posts": null,
        "total_posts": null,
        "elevation_min_m": null,
        "elevation_max_m": null,
        "elevation_median_m": null,
        "observation": null,
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-20",
      "source_id": "FO35S141",
      "source_sha256": "07772a1979d35a6358617ec112a1c177a545a3ed0b196e75c4e43e4cd8b5095e",
      "look_family": "stereo",
      "latitude_deg": -35.16537458252124,
      "longitude_east_deg": 140.80862569812558,
      "native_rc": [
        1640,
        954
      ],
      "visual_group": "extended_structure",
      "description": "Thin extended straight and branching structures dominate the stereo/right neighborhood; no uniquely bounded opening resolves.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": null,
        "followup_reason": null,
        "ordinary_alternatives": []
      },
      "contexts": [
        {
          "source_id": "FO35S141",
          "look_family": "stereo",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-20-FO35S141.png"
        },
        {
          "source_id": "FR35S141",
          "look_family": "right",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-20-FR35S141.png"
        },
        {
          "source_id": "FL35S141",
          "look_family": "left",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-20-FL35S141.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "regional_context_available",
        "inside_nominal_bounds": true,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": "2d0f122d166f515edc5da1f1cf9ea4e00a281f566633a846055d9be93e234d32",
        "shape": [
          33,
          33
        ],
        "usable_posts": 1089,
        "finite_posts": 1089,
        "total_posts": 1089,
        "elevation_min_m": 12942.0,
        "elevation_max_m": 13031.021484375,
        "elevation_median_m": 12973.0,
        "observation": "Coarse stepped regions with a higher lower-edge patch; compact relief unqualified.",
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-21",
      "source_id": "FL47S037",
      "source_sha256": "fb1167db38c6889d5a915f93c5a841f40af54b6d593a07070086c21fffdca534",
      "look_family": "left",
      "latitude_deg": -47.864171758569356,
      "longitude_east_deg": 35.86788640431579,
      "native_rc": [
        2624,
        75
      ],
      "visual_group": "compact_unresolved",
      "description": "A compact form repeats in same-look overlap inside a field of similar rounded features. Shield-terrain mapping and a nearby edifice point are ordinary volcanic alternatives.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": "A comparatively clear bright curved segment lies image-right of a darker rounded/diffuse patch. The nominal marker falls near their boundary, rather than at a demonstrably physical center.",
        "followup_reason": null,
        "ordinary_alternatives": [
          "A small circular or arcuate landform in a field of similar features.",
          "A local roughness/rim segment rather than an isolated opening.",
          "A short curved structure enhanced by viewing geometry and speckle."
        ]
      },
      "contexts": [
        {
          "source_id": "FL47S037",
          "look_family": "left",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            590,
            460
          ],
          "center_in_window": [
            384,
            75
          ],
          "image_asset": "assets/card-21-FL47S037.png"
        },
        {
          "source_id": "FL47S035",
          "look_family": "left",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            590,
            722
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-21-FL47S035.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "outside_product_bounds",
        "inside_nominal_bounds": false,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": null,
        "shape": null,
        "usable_posts": null,
        "finite_posts": null,
        "total_posts": null,
        "elevation_min_m": null,
        "elevation_max_m": null,
        "elevation_median_m": null,
        "observation": null,
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-22",
      "source_id": "FL31S227",
      "source_sha256": "0958f24d2a426c614b502d7360c5e4940b242f2cfaed01fa621be571f43e1d3a",
      "look_family": "left",
      "latitude_deg": -30.87775883246431,
      "longitude_east_deg": 226.45007317053242,
      "native_rc": [
        1235,
        601
      ],
      "visual_group": "compact_unresolved",
      "description": "A compact curved bright feature is close to extended linework. Opposite-looking compact returns are displaced from the nominal point, so physical correspondence needs registration.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "recognizable_qualitative_counterpart",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": "A narrow vertically elongated bright crescent sits to the right of a weaker dark patch near the marked center; the bright feature is easier to trace than a separate dark outline.",
        "followup_reason": "Full-context topology now supports a particular FR appearance association; diffuse dark region and no convincing reversal yield no pit classification",
        "ordinary_alternatives": [
          "Short curving segment within the surrounding line network",
          "Localized roughness or slope contrast"
        ]
      },
      "contexts": [
        {
          "source_id": "FL31S227",
          "look_family": "left",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-22-FL31S227.png"
        },
        {
          "source_id": "FR31S227",
          "look_family": "right",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-22-FR31S227.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "outside_product_bounds",
        "inside_nominal_bounds": false,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": null,
        "shape": null,
        "usable_posts": null,
        "finite_posts": null,
        "total_posts": null,
        "elevation_min_m": null,
        "elevation_max_m": null,
        "elevation_median_m": null,
        "observation": null,
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-23",
      "source_id": "FL39N283",
      "source_sha256": "1e01e6fc3c692b8e3a3694c62adaf7880ce7394edc47686b943ce55aebac869a",
      "look_family": "left",
      "latitude_deg": 39.8089667097717,
      "longitude_east_deg": 283.1213796246817,
      "native_rc": [
        268,
        1212
      ],
      "visual_group": "compact_unresolved",
      "description": "A broad rounded rim-like form is visible in the detail, with larger linework around it. A closed depression or relief/material boundary is a credible alternative; opening and origin are unresolved.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": "An elongated bright patch lies immediately right of the center beside a weak darker patch on the left. Additional bright spots above and below complicate any single compact outline.",
        "followup_reason": null,
        "ordinary_alternatives": [
          "Short segment or intersection in extended curving linework",
          "Localized roughness contrast within banded terrain"
        ]
      },
      "contexts": [
        {
          "source_id": "FL39N283",
          "look_family": "left",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            653,
            769
          ],
          "center_in_window": [
            268,
            384
          ],
          "image_asset": "assets/card-23-FL39N283.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "outside_product_bounds",
        "inside_nominal_bounds": false,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": null,
        "shape": null,
        "usable_posts": null,
        "finite_posts": null,
        "total_posts": null,
        "elevation_min_m": null,
        "elevation_max_m": null,
        "elevation_median_m": null,
        "observation": null,
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-24",
      "source_id": "FO69N358",
      "source_sha256": "ef28f1a47a82b0f8d806d14d3c7c10c87ffed6464aeaf8cacc941aeed308ff8f",
      "look_family": "stereo",
      "latitude_deg": 68.19760890060373,
      "longitude_east_deg": 358.2466139751909,
      "native_rc": [
        2537,
        1505
      ],
      "visual_group": "extended_structure",
      "description": "Several branching bright segments converge through the selected point and continue into the surrounding network.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": null,
        "followup_reason": null,
        "ordinary_alternatives": []
      },
      "contexts": [
        {
          "source_id": "FO69N358",
          "look_family": "stereo",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            677,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-24-FO69N358.png"
        },
        {
          "source_id": "FL69N358",
          "look_family": "left",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            677,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-24-FL69N358.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "regional_context_available",
        "inside_nominal_bounds": true,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": "f2ec9b763781fa625234f7c599c859e6957d638b42ad5722820d5d705cafef92",
        "shape": [
          33,
          33
        ],
        "usable_posts": 1089,
        "finite_posts": 1089,
        "total_posts": 1089,
        "elevation_min_m": 15045.5244140625,
        "elevation_max_m": 16030.7314453125,
        "elevation_median_m": 15604.685546875,
        "observation": "Variable banded terrain, broad relative to the target; compact relief unqualified.",
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-25",
      "source_id": "FL37S189",
      "source_sha256": "13a170dcae281e9b41cb0a3d2545835d7bd468601dd647eaac2acb84b03d9061",
      "look_family": "left",
      "latitude_deg": -37.26692646507836,
      "longitude_east_deg": 188.5494217654138,
      "native_rc": [
        1783,
        637
      ],
      "visual_group": "compact_unresolved",
      "description": "A small bright/dark form lies between larger curved line structures. Opposite-look neighborhoods share the terrain, but compact-center registration remains unqualified.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "recognizable_qualitative_counterpart",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": "An elongated diffuse bright bulge immediately right of the center borders a darker area to its left. It is stretched vertically rather than having a crisp compact outline.",
        "followup_reason": "Full-context line topology supports a particular Right appearance association; the diffuse bulge remains embedded in extended linework, with no physical pit classification",
        "ordinary_alternatives": [
          "Bend or widening of a long curving linear feature",
          "Localized slope or roughness contrast along a line"
        ]
      },
      "contexts": [
        {
          "source_id": "FL37S189",
          "look_family": "left",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-25-FL37S189.png"
        },
        {
          "source_id": "FR37S189",
          "look_family": "right",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-25-FR37S189.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "outside_product_bounds",
        "inside_nominal_bounds": false,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": null,
        "shape": null,
        "usable_posts": null,
        "finite_posts": null,
        "total_posts": null,
        "elevation_min_m": null,
        "elevation_max_m": null,
        "elevation_median_m": null,
        "observation": null,
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-26",
      "source_id": "FL41S149",
      "source_sha256": "665bb4f5bf102ad6df50a43a8ff4623e86080da683719de20ca3ba9b09469a4d",
      "look_family": "left",
      "latitude_deg": -41.81517118578134,
      "longitude_east_deg": 148.26353749245405,
      "native_rc": [
        2555,
        334
      ],
      "visual_group": "compact_unresolved",
      "description": "A small curved/elongated bright return lies within line-textured terrain. Its nominal right-look comparison does not settle pit versus ordinary structure.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "recognizable_neighborhood_target_uncertain",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": "A weak elongated bright patch immediately right of the marked center adjoins darker tone to its left. A separate sharper narrow bright line lies farther left.",
        "followup_reason": "The surrounding junctions and separate stronger crescent match, but the selected weak accent remains uncertain; the neighboring crescent is not the representative",
        "ordinary_alternatives": [
          "Localized line bend or short line segment",
          "Roughness or slope contrast embedded in extended structure"
        ]
      },
      "contexts": [
        {
          "source_id": "FL41S149",
          "look_family": "left",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            659,
            719
          ],
          "center_in_window": [
            384,
            334
          ],
          "image_asset": "assets/card-26-FL41S149.png"
        },
        {
          "source_id": "FR41S149",
          "look_family": "right",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            659,
            719
          ],
          "center_in_window": [
            384,
            334
          ],
          "image_asset": "assets/card-26-FR41S149.png"
        },
        {
          "source_id": "FO41S149",
          "look_family": "stereo",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 10495,
            "missing_dn0": 6146,
            "missing_fraction": 0.36932876630010214,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            659,
            719
          ],
          "center_in_window": [
            384,
            334
          ],
          "image_asset": "assets/card-26-FO41S149.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "regional_context_available",
        "inside_nominal_bounds": true,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": "90abc5e3d545a39e57fa96cb8b5260897e2ef6f226596eaeb4057615366f8e82",
        "shape": [
          33,
          33
        ],
        "usable_posts": 1089,
        "finite_posts": 1089,
        "total_posts": 1089,
        "elevation_min_m": 11692.0615234375,
        "elevation_max_m": 11803.9248046875,
        "elevation_median_m": 11775.5703125,
        "observation": "Broad smooth gradient with stepped edges; no distinct compact relief resolved at the nominal marker.",
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-27",
      "source_id": "FL39S055",
      "source_sha256": "caf4da5ccd73cd401ee08537196a172ad876508a51b3ef3b663f351bd41f0714",
      "look_family": "left",
      "latitude_deg": -39.078735479665774,
      "longitude_east_deg": 54.321103638843205,
      "native_rc": [
        1518,
        350
      ],
      "visual_group": "extended_structure",
      "description": "Dense intersecting bright line sets span both look contexts. The local return is part of that extended fabric.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": null,
        "followup_reason": null,
        "ordinary_alternatives": []
      },
      "contexts": [
        {
          "source_id": "FL39S055",
          "look_family": "left",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            735
          ],
          "center_in_window": [
            384,
            350
          ],
          "image_asset": "assets/card-27-FL39S055.png"
        },
        {
          "source_id": "FR39S055",
          "look_family": "right",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            735
          ],
          "center_in_window": [
            384,
            350
          ],
          "image_asset": "assets/card-27-FR39S055.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "regional_context_available",
        "inside_nominal_bounds": true,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": "37b2c0285ec6d44d163cdd2086b8de7f7a0ca9e0c8906af8db42948ebab6639e",
        "shape": [
          33,
          33
        ],
        "usable_posts": 1089,
        "finite_posts": 1089,
        "total_posts": 1089,
        "elevation_min_m": 11529.0,
        "elevation_max_m": 11615.0,
        "elevation_median_m": 11554.0625,
        "observation": "Large rectangular plateaus; compact relief unqualified.",
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-28",
      "source_id": "FL47S289",
      "source_sha256": "f652f645785004a59aadb33ba0cc451487c93dcb6ef6af5c0ec77854c40b4194",
      "look_family": "left",
      "latitude_deg": -46.627071511769785,
      "longitude_east_deg": 289.5419814576233,
      "native_rc": [
        882,
        1557
      ],
      "visual_group": "extended_structure",
      "description": "The scored bright segment connects to longer narrow structures; broader bands run across the neighborhood.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": null,
        "followup_reason": null,
        "ordinary_alternatives": []
      },
      "contexts": [
        {
          "source_id": "FL47S289",
          "look_family": "left",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-28-FL47S289.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "outside_product_bounds",
        "inside_nominal_bounds": false,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": null,
        "shape": null,
        "usable_posts": null,
        "finite_posts": null,
        "total_posts": null,
        "elevation_min_m": null,
        "elevation_max_m": null,
        "elevation_median_m": null,
        "observation": null,
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-29",
      "source_id": "FO73N351",
      "source_sha256": "34d986ab62ed1bad212586515bd893aaa7ca08b252eca5114800cbb8ae009a13",
      "look_family": "stereo",
      "latitude_deg": 73.96733316946757,
      "longitude_east_deg": 352.2641877785785,
      "native_rc": [
        45,
        1662
      ],
      "visual_group": "weak_or_unresolved",
      "description": "The stereo detail contains only a faint short return; no clear bounded dark interior resolves.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 14190,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 14190,
        "shape": [
          110,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": null,
        "followup_reason": null,
        "ordinary_alternatives": []
      },
      "contexts": [
        {
          "source_id": "FO73N351",
          "look_family": "stereo",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 14190,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 14190,
            "shape": [
              110,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            430,
            769
          ],
          "center_in_window": [
            45,
            384
          ],
          "image_asset": "assets/card-29-FO73N351.png"
        },
        {
          "source_id": "FL73N351",
          "look_family": "left",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 14190,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 14190,
            "shape": [
              110,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            430,
            769
          ],
          "center_in_window": [
            45,
            384
          ],
          "image_asset": "assets/card-29-FL73N351.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "regional_context_available",
        "inside_nominal_bounds": true,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": "4e504ff970d0200465bedfc33c2e1f7d277dad8813801ed40d34076c2236fbc6",
        "shape": [
          33,
          33
        ],
        "usable_posts": 1089,
        "finite_posts": 1089,
        "total_posts": 1089,
        "elevation_min_m": 13108.013671875,
        "elevation_max_m": 13342.736328125,
        "elevation_median_m": 13193.8896484375,
        "observation": "Broad horizontal bands and stepped regions; compact relief unqualified.",
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-30",
      "source_id": "FO39S181",
      "source_sha256": "8c750b55edea92097f2948c6cab14caf3816011f7b59bf771b500b77732d4376",
      "look_family": "stereo",
      "latitude_deg": -38.20097663635678,
      "longitude_east_deg": 180.14794691731407,
      "native_rc": [
        282,
        181
      ],
      "visual_group": "extended_structure",
      "description": "A narrow curving bright structure passes through the selected area in stereo/right neighborhoods.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": null,
        "followup_reason": null,
        "ordinary_alternatives": []
      },
      "contexts": [
        {
          "source_id": "FO39S181",
          "look_family": "stereo",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            667,
            566
          ],
          "center_in_window": [
            282,
            181
          ],
          "image_asset": "assets/card-30-FO39S181.png"
        },
        {
          "source_id": "FR39S181",
          "look_family": "right",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            667,
            566
          ],
          "center_in_window": [
            282,
            181
          ],
          "image_asset": "assets/card-30-FR39S181.png"
        },
        {
          "source_id": "FL39S181",
          "look_family": "left",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            667,
            566
          ],
          "center_in_window": [
            282,
            181
          ],
          "image_asset": "assets/card-30-FL39S181.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "outside_product_bounds",
        "inside_nominal_bounds": false,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": null,
        "shape": null,
        "usable_posts": null,
        "finite_posts": null,
        "total_posts": null,
        "elevation_min_m": null,
        "elevation_max_m": null,
        "elevation_median_m": null,
        "observation": null,
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-31",
      "source_id": "FO31S091",
      "source_sha256": "025254161595c1b29a8eb527c7db20f7d4666b5d5a3b88a72dc489c826e62e84",
      "look_family": "stereo",
      "latitude_deg": -30.093741224848507,
      "longitude_east_deg": 90.92914511419626,
      "native_rc": [
        131,
        1131
      ],
      "visual_group": "extended_structure",
      "description": "The stereo response sits on a narrow bright segment among long lines. Nominal left coverage is entirely missing, and the right neighborhood is unregistered.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": null,
        "followup_reason": null,
        "ordinary_alternatives": []
      },
      "contexts": [
        {
          "source_id": "FO31S091",
          "look_family": "stereo",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            516,
            769
          ],
          "center_in_window": [
            131,
            384
          ],
          "image_asset": "assets/card-31-FO31S091.png"
        },
        {
          "source_id": "FL31S091",
          "look_family": "left",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 0,
            "missing_dn0": 16641,
            "missing_fraction": 1.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            516,
            769
          ],
          "center_in_window": [
            131,
            384
          ],
          "image_asset": "assets/card-31-FL31S091.png"
        },
        {
          "source_id": "FR31S091",
          "look_family": "right",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            516,
            769
          ],
          "center_in_window": [
            131,
            384
          ],
          "image_asset": "assets/card-31-FR31S091.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "regional_context_available",
        "inside_nominal_bounds": true,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": "e9d640b3c7ecfe5fdaaaeb34d4e8ac134e8d73aef3958571b89fad6719db03bb",
        "shape": [
          33,
          33
        ],
        "usable_posts": 1089,
        "finite_posts": 1089,
        "total_posts": 1089,
        "elevation_min_m": 11715.0,
        "elevation_max_m": 11777.0,
        "elevation_median_m": 11747.7431640625,
        "observation": "Coarse rectangular patches; compact relief unqualified.",
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-32",
      "source_id": "FL49S166",
      "source_sha256": "25be530973ef840cc1bb3473510e38d3d8282f8550425cda07cb78ca24f34e1c",
      "look_family": "left",
      "latitude_deg": -49.8506803487668,
      "longitude_east_deg": 167.37272268271695,
      "native_rc": [
        2605,
        2359
      ],
      "visual_group": "compact_unresolved",
      "description": "Complex bright arc segments occur near a ridge network. Background landmarks demonstrate a displaced opposite-look neighborhood; edifice and distal-impact alternatives remain open.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "recognizable_neighborhood_target_uncertain",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": "A curved elongated bright accent lies immediately right of the cross. Darker mottled tone occurs around it, including to the right and below, while a weaker dark area also lies left of the accent; choosing one dark region as its paired component is ambiguous.",
        "followup_reason": "The diagonal line, northern rounded return and southern mottled terrain match, but reviewers differ on assigning the particular curved accent; target identity and dark-region pairing remain uncertain",
        "ordinary_alternatives": [
          "Localized curved roughness or slope contrast within diffuse textured terrain",
          "Short bright edge associated with broader surrounding structure"
        ]
      },
      "contexts": [
        {
          "source_id": "FL49S166",
          "look_family": "left",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            609,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-32-FL49S166.png"
        },
        {
          "source_id": "FR49S166",
          "look_family": "right",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            609,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-32-FR49S166.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "outside_product_bounds",
        "inside_nominal_bounds": false,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": null,
        "shape": null,
        "usable_posts": null,
        "finite_posts": null,
        "total_posts": null,
        "elevation_min_m": null,
        "elevation_max_m": null,
        "elevation_median_m": null,
        "observation": null,
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-33",
      "source_id": "FR59S349",
      "source_sha256": "2732339781f9c47b44f2ceb4c91ccb39d8bf680d84a950849113f74965d9bc30",
      "look_family": "right",
      "latitude_deg": -58.61712813310723,
      "longitude_east_deg": 350.2327918331898,
      "native_rc": [
        868,
        1675
      ],
      "visual_group": "compact_unresolved",
      "description": "A compact bright/dark form occurs among numerous rounded features. Opposite-looking broad structures match approximately, but the specific center remains uncertain.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": "At the representative there is a compact curved bright segment immediately image-right of a darker mottled patch. The selected point lies near their transition, not at a securely defined feature center.",
        "followup_reason": null,
        "ordinary_alternatives": [
          "Small volcanic edifice or partial circular rim with look-dependent illuminated slopes.",
          "Small crater or depression with asymmetric return.",
          "Curved ridge or roughness/contact boundary, enhanced by speckle and incidence."
        ]
      },
      "contexts": [
        {
          "source_id": "FR59S349",
          "look_family": "right",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-33-FR59S349.png"
        },
        {
          "source_id": "FL59S349",
          "look_family": "left",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-33-FL59S349.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "outside_product_bounds",
        "inside_nominal_bounds": false,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": null,
        "shape": null,
        "usable_posts": null,
        "finite_posts": null,
        "total_posts": null,
        "elevation_min_m": null,
        "elevation_max_m": null,
        "elevation_median_m": null,
        "observation": null,
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-34",
      "source_id": "FO27N347",
      "source_sha256": "f8de7758c6a5a6f4b8985e5cc87e1930b11066ab4f03c17a7f4e63cc6a9c107e",
      "look_family": "stereo",
      "latitude_deg": 26.334673856625358,
      "longitude_east_deg": 346.90987237700347,
      "native_rc": [
        2344,
        1222
      ],
      "visual_group": "weak_or_unresolved",
      "description": "Only a weak short return is clear at the nominal center. Other rounded and linear features exist nearby; no opening resolves.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": null,
        "followup_reason": null,
        "ordinary_alternatives": []
      },
      "contexts": [
        {
          "source_id": "FO27N347",
          "look_family": "stereo",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-34-FO27N347.png"
        },
        {
          "source_id": "FL27N347",
          "look_family": "left",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            769,
            769
          ],
          "center_in_window": [
            384,
            384
          ],
          "image_asset": "assets/card-34-FL27N347.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "regional_context_available",
        "inside_nominal_bounds": true,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": "e5132081c4b1a925e14205947da6a7bf313c9f8ac9c1ab6bd931d87de45185d2",
        "shape": [
          33,
          33
        ],
        "usable_posts": 1089,
        "finite_posts": 1089,
        "total_posts": 1089,
        "elevation_min_m": 11996.2744140625,
        "elevation_max_m": 12137.0634765625,
        "elevation_median_m": 12081.4033203125,
        "observation": "Broad smooth gradient/high, without isolated target-scale relief resolved.",
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    },
    {
      "card_id": "card-35",
      "source_id": "FO41S181",
      "source_sha256": "d935473ca6b0846b54c4d1672d0b66e8590400a70633a0580c8a84ad7982d7af",
      "look_family": "stereo",
      "latitude_deg": -40.19174342218558,
      "longitude_east_deg": 180.48602039791584,
      "native_rc": [
        269,
        540
      ],
      "visual_group": "extended_structure",
      "description": "The selected response lies on long intersecting linework visible in all three look neighborhoods; a compact aperture is not uniquely resolved.",
      "physical_class": null,
      "coordinate_qualifier": "Nominal 75 m native source pixel on Venus radius 6,051,000 m; not a surveyed feature center or physical registration.",
      "central_support": {
        "high_dn251_to255": 0,
        "high_dn_fraction": 0.0,
        "legacy_supported_dn1_to250": 16641,
        "missing_dn0": 0,
        "missing_fraction": 0.0,
        "pixels": 16641,
        "shape": [
          129,
          129
        ],
        "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
      },
      "counterpart_status": "not_established",
      "precise_registration_qualified": false,
      "focused": {
        "original_observation": null,
        "followup_reason": null,
        "ordinary_alternatives": []
      },
      "contexts": [
        {
          "source_id": "FO41S181",
          "look_family": "stereo",
          "role": "original",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            654,
            769
          ],
          "center_in_window": [
            269,
            384
          ],
          "image_asset": "assets/card-35-FO41S181.png"
        },
        {
          "source_id": "FL41S181",
          "look_family": "left",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            654,
            769
          ],
          "center_in_window": [
            269,
            384
          ],
          "image_asset": "assets/card-35-FL41S181.png"
        },
        {
          "source_id": "FR41S181",
          "look_family": "right",
          "role": "overlapping_native_source",
          "quality": {
            "high_dn251_to255": 0,
            "high_dn_fraction": 0.0,
            "legacy_supported_dn1_to250": 16641,
            "missing_dn0": 0,
            "missing_fraction": 0.0,
            "pixels": 16641,
            "shape": [
              129,
              129
            ],
            "scope": "Central nominal 129-pixel window, clipped at source edges; not the full context or physical registration."
          },
          "shape": [
            654,
            769
          ],
          "center_in_window": [
            269,
            384
          ],
          "image_asset": "assets/card-35-FR41S181.png"
        }
      ],
      "stereo_topography": {
        "product_id": "herrick2020-fused-cycle1-cycle3",
        "status": "outside_product_bounds",
        "inside_nominal_bounds": false,
        "source_url": "https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_stereo_topography/data/mosaic_allstereo.img",
        "window_sha256": null,
        "shape": null,
        "usable_posts": null,
        "finite_posts": null,
        "total_posts": null,
        "elevation_min_m": null,
        "elevation_max_m": null,
        "elevation_median_m": null,
        "observation": null,
        "stereo_only_support_qualified": false,
        "compact_relief_qualified": false
      }
    }
  ]
};
