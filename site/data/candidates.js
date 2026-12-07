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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 1033,
              "unit": "pl1",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 204,
              "unit": "Plains1",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": [
            {
              "table_id": "08_volcanic_fields",
              "stable_id": "5958f8cec2c94f52ec70facb79623f91dfecbf166240ce2b582d7c62778f38c2",
              "original_oid": "7",
              "category": "volcanic_field",
              "relation": "inside"
            }
          ]
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 701347.0387755553,
            "nearest_centers": [
              {
                "name": "Erinna",
                "stable_id": "52ccc4fdda62aac9aaf3b88e8bda6a370ebc88b30858d1024d6a566dd8a1ca24",
                "center_distance_m": 701347.0387755553,
                "reported_diameter_km": 33.8,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 700509.079525547,
            "nearest_centers": [
              {
                "name": "Erinna",
                "stable_id": "91edec9cb0266625d6ac55dedbc5940d3823443b9eac2c226b6e47e43d7d27e9",
                "center_distance_m": 700509.079525547,
                "reported_diameter_km": 32.4,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-75.86772367488413\u0026lng=-22.699664124005324\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 1191,
              "unit": "ps",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 267,
              "unit": "Plains4",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": []
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 345201.8840003686,
            "nearest_centers": [
              {
                "name": "Duse",
                "stable_id": "c8c6cd2a4312c8c09cf81eccb927f0fcc38174da383e1e6122610b8fb1b9ba27",
                "center_distance_m": 345201.8840003686,
                "reported_diameter_km": 30.4,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 349240.6730353122,
            "nearest_centers": [
              {
                "name": "Duse",
                "stable_id": "1ee3ccd381392c4790c0658b23fef31955e1b2eb956ba9a4463d0cd57e63df86",
                "center_distance_m": 349240.6730353122,
                "reported_diameter_km": 31.0,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-82.49001269370704\u0026lng=23.22527614980381\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 736,
              "unit": "pl2",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 152,
              "unit": "Plains2",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": []
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 640871.0715708819,
            "nearest_centers": [
              {
                "name": "Emilia",
                "stable_id": "ac4f63c5757e0a9c28145c1eab89ec1c67447a033224e57c88762a8f920d27e6",
                "center_distance_m": 640871.0715708819,
                "reported_diameter_km": 12.5,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 640871.0715708819,
            "nearest_centers": [
              {
                "name": "Emilia",
                "stable_id": "690d86eb0ed445ada36b409209b0d1220eb0e8bf03cd975da7a9ddbd85c6b5f6",
                "center_distance_m": 640871.0715708819,
                "reported_diameter_km": 11.9,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-21.465772041791055\u0026lng=84.48951250093138\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 882,
              "unit": "pl2",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 181,
              "unit": "Plains2",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": []
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 158436.80910647786,
            "nearest_centers": [
              {
                "name": "Nomeda",
                "stable_id": "90665a29711a8373bd45868c0a22e2975420121c8db1c8084bedb6d73496a404",
                "center_distance_m": 158436.80910647786,
                "reported_diameter_km": 10.4,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 158188.54708491164,
            "nearest_centers": [
              {
                "name": "Nomeda",
                "stable_id": "6e5087be32c6e26601ee8f8aa25c342ad705021ce10dccbf77c4d26f601e4bc4",
                "center_distance_m": 158188.54708491164,
                "reported_diameter_km": 12.0,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-50.46515258638175\u0026lng=56.74328191747675\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 1191,
              "unit": "ps",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 267,
              "unit": "Plains4",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": []
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 201489.06968507348,
            "nearest_centers": [
              {
                "name": "Wieck",
                "stable_id": "a5422b3e568f410f412c4d30082228d815a46d8624b18a62d1bdce546c66e527",
                "center_distance_m": 201489.06968507348,
                "reported_diameter_km": 20.2,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 202863.8027318081,
            "nearest_centers": [
              {
                "name": "Wieck",
                "stable_id": "c4b9b8d0a27da67dd981cf077cb87652d8a62c13391e67c31f2e7b025fee4a58",
                "center_distance_m": 202863.8027318081,
                "reported_diameter_km": 19.4,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-75.2697682169018\u0026lng=-121.26593457041605\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "rifts2_0_polygon",
              "source_objectid": 44,
              "unit": "Rift",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            },
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 983,
              "unit": " ",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            },
            {
              "layer_id": "cclf3_0_polygon",
              "source_objectid": 613,
              "unit": "Coronae",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 896,
              "unit": "Coronae",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": []
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 353663.1465238497,
            "nearest_centers": [
              {
                "name": "Lu Zhi",
                "stable_id": "6fb20877a6b0038ac3d0cd667f69275a8f4ec6a6ed3be13712d455466d2bf5b2",
                "center_distance_m": 353663.1465238497,
                "reported_diameter_km": 8.3,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 352505.2318577125,
            "nearest_centers": [
              {
                "name": "Lu Zhi",
                "stable_id": "b9f1fb4f9818be4acc0641656aeb5ea4a6556b4f99f17bc76e637bf49a51eabe",
                "center_distance_m": 352505.2318577125,
                "reported_diameter_km": 7.6,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-45.604964161437294\u0026lng=-58.62430852837292\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 1097,
              "unit": "pl3",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 213,
              "unit": "Plains3",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": []
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 31451.609134421302,
            "nearest_centers": [
              {
                "name": "Hurston",
                "stable_id": "417ca685aeb8151c1157d34c732e4213c696f30704d01ac275546b640a1767c0",
                "center_distance_m": 31451.609134421302,
                "reported_diameter_km": 52.4,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 36015.44563013088,
            "nearest_centers": [
              {
                "name": "Hurston",
                "stable_id": "7f3febeff3627ed79101277bab073905143f6654fe89465e219402b970ba38a0",
                "center_distance_m": 36015.44563013088,
                "reported_diameter_km": 52.3,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-77.87340660874611\u0026lng=93.840308711531\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 1019,
              "unit": "pl2",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 202,
              "unit": "Plains2",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": [
            {
              "table_id": "08_volcanic_fields",
              "stable_id": "82506f1a9c3b3bde01cb0ec33ad2c81dbe93dbc94ebe484aeb8fd3d0f15297f5",
              "original_oid": "42",
              "category": "volcanic_field",
              "relation": "inside"
            }
          ]
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 271555.1939075336,
            "nearest_centers": [
              {
                "name": "Flutra",
                "stable_id": "a18a116cc6b89ea422fbb2297407c0ab81146780d45d45f2ca4d912bbc2a28bb",
                "center_distance_m": 271555.1939075336,
                "reported_diameter_km": 6.0,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 268741.4731522239,
            "nearest_centers": [
              {
                "name": "Flutra",
                "stable_id": "52adf0aef1fff40ac7c6f85217c31c6bce16b22066ea65561e6fc0e476d8a45d",
                "center_distance_m": 268741.4731522239,
                "reported_diameter_km": 5.5,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-70.03266460538563\u0026lng=106.49344356813853\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "tess3_0_polygon",
              "source_objectid": 364,
              "unit": "Tessera",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            },
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 1114,
              "unit": " ",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 2221,
              "unit": "Tessera",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": []
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 641457.4922061744,
            "nearest_centers": [
              {
                "name": "Ulrique",
                "stable_id": "fa2a95896226a38cb61bc9b275ef4ea4ec8df76c58acf5580914c5e68227f56f",
                "center_distance_m": 641457.4922061744,
                "reported_diameter_km": 19.6,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 634519.2957837378,
            "nearest_centers": [
              {
                "name": "Ulrique",
                "stable_id": "b12da7d7c5052c84ec2704c908f8515115e504abbde1b3e56977cedabb87539a",
                "center_distance_m": 634519.2957837378,
                "reported_diameter_km": 20.0,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=72.51434401622306\u0026lng=36.88654464208947\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 736,
              "unit": "pl2",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 152,
              "unit": "Plains2",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": []
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 542398.6098536359,
            "nearest_centers": [
              {
                "name": "Emilia",
                "stable_id": "ac4f63c5757e0a9c28145c1eab89ec1c67447a033224e57c88762a8f920d27e6",
                "center_distance_m": 542398.6098536359,
                "reported_diameter_km": 12.5,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 542398.6098536359,
            "nearest_centers": [
              {
                "name": "Emilia",
                "stable_id": "690d86eb0ed445ada36b409209b0d1220eb0e8bf03cd975da7a9ddbd85c6b5f6",
                "center_distance_m": 542398.6098536359,
                "reported_diameter_km": 11.9,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-22.352950245917196\u0026lng=91.52880692658195\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 1239,
              "unit": "pl3",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 2239,
              "unit": "Plains3",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": []
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 213615.75592006563,
            "nearest_centers": [
              {
                "name": "Howe",
                "stable_id": "f10eb0364aebde2548912a0dc2e05f87d566570308399b988150f9fa4aa6ab7c",
                "center_distance_m": 213615.75592006563,
                "reported_diameter_km": 38.6,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 215572.333461816,
            "nearest_centers": [
              {
                "name": "Howe",
                "stable_id": "5243adad84796ddcb72f2b0ad9ea2bb9ee8ef26b83d4833e57f3555665c9e447",
                "center_distance_m": 215572.333461816,
                "reported_diameter_km": 38.5,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-47.40824847587973\u0026lng=176.42510755263405\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 929,
              "unit": "pl2",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 189,
              "unit": "Plains2",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": []
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 325108.0269349701,
            "nearest_centers": [
              {
                "name": "Lehmann",
                "stable_id": "8250abedb06b50c4e6873df7fc756079bd665d79ceb7d081deafcd6076516b39",
                "center_distance_m": 325108.0269349701,
                "reported_diameter_km": 21.7,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 327361.10546502273,
            "nearest_centers": [
              {
                "name": "Lehmann",
                "stable_id": "9f77236d925f7829b98617d4035ccf10cbc5a6bf2a3b43231170fbf5d547ba8c",
                "center_distance_m": 327361.10546502273,
                "reported_diameter_km": 22.8,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-42.550373542022534\u0026lng=35.40900749926321\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "shield_0_polygon",
              "source_objectid": 633,
              "unit": "Shields",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            },
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 1241,
              "unit": " ",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 1867,
              "unit": "Shields",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": [
            {
              "table_id": "08_volcanic_fields",
              "stable_id": "65fbf7baafa154205d089b3e18187e43e7eb00c5b3b3e272d2c02625809b18f5",
              "original_oid": "13",
              "category": "volcanic_field",
              "relation": "inside"
            }
          ]
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 170472.47282838076,
            "nearest_centers": [
              {
                "name": "Yokhtik",
                "stable_id": "22bf2e19367d9a9afdf0966dabee469fb6c32a3eb93c67c6ee3ac323149fd007",
                "center_distance_m": 170472.47282838076,
                "reported_diameter_km": 11.4,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 170472.47282838076,
            "nearest_centers": [
              {
                "name": "Yokhtik",
                "stable_id": "22163f251f1e72fdcd58f4a8a06a02761175641117365d843f52f64feab45a99",
                "center_distance_m": 170472.47282838076,
                "reported_diameter_km": 11.5,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-49.91246434501913\u0026lng=160.59464468123136\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 1019,
              "unit": "pl2",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 202,
              "unit": "Plains2",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": []
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 111175.25870591724,
            "nearest_centers": [
              {
                "name": "Matahina",
                "stable_id": "1e29d9cfc1484ddd94bd8475f38bff0323662adfe699a2e42ea40ebc94be8727",
                "center_distance_m": 111175.25870591724,
                "reported_diameter_km": 8.5,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 107692.90838250592,
            "nearest_centers": [
              {
                "name": "Matahina",
                "stable_id": "a6134677ab401eaeec6612ed8210f916917218e510f080f191cd1d32a3d926fb",
                "center_distance_m": 107692.90838250592,
                "reported_diameter_km": 8.3,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-71.30172209162608\u0026lng=65.23366431778734\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 1191,
              "unit": "ps",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 267,
              "unit": "Plains4",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": []
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 415940.5462137521,
            "nearest_centers": [
              {
                "name": "Ottavia",
                "stable_id": "c7a44303413a1570ed2fa6fc67be7afcc7798a9cdabf49201396cf7002cbc741",
                "center_distance_m": 415940.5462137521,
                "reported_diameter_km": 12.9,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 408886.64982273465,
            "nearest_centers": [
              {
                "name": "Ottavia",
                "stable_id": "27d9c122198936b66c46e7f67d5030d94e65c1bb787a5ae46dab5bfb08e9a580",
                "center_distance_m": 408886.64982273465,
                "reported_diameter_km": 12.4,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-47.94299961585681\u0026lng=-167.08131089587602\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 1010,
              "unit": "pl2",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 199,
              "unit": "Plains2",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": []
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 587301.2363327029,
            "nearest_centers": [
              {
                "name": "Alcott",
                "stable_id": "751934819b41dbae21a5594ae71a8a652b8d38d74f5a10f5229af4accb689f9d",
                "center_distance_m": 587301.2363327029,
                "reported_diameter_km": 66.0,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 587486.7768188033,
            "nearest_centers": [
              {
                "name": "Alcott",
                "stable_id": "9151bfec3c0c65e4f6bf488fdc780d0cb557e9769df9e1ba009411786a697c3b",
                "center_distance_m": 587486.7768188033,
                "reported_diameter_km": 62.7,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-57.9238280382048\u0026lng=-15.885353723721664\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 1186,
              "unit": "pl3",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 264,
              "unit": "Plains3",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": [
            {
              "table_id": "08_volcanic_fields",
              "stable_id": "d74591f6e0b052552309175c2a2df1813360a3f09240f3f8460f3aa6cf2ff203",
              "original_oid": "164",
              "category": "volcanic_field",
              "relation": "inside"
            }
          ]
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 261915.0348314095,
            "nearest_centers": [
              {
                "name": "Pena",
                "stable_id": "dae6dde95b33b2b1eead25a0af1b6b88f9ad9207a162a30fc56b6acba8fc5057",
                "center_distance_m": 261915.0348314095,
                "reported_diameter_km": 29.6,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 259619.68330643192,
            "nearest_centers": [
              {
                "name": "Pena",
                "stable_id": "2d156bd95f5bf9cac4ae18e0bf8c448747240501760a7fc7fa95e00a1aa6005a",
                "center_distance_m": 259619.68330643192,
                "reported_diameter_km": 30.5,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-25.10998203777197\u0026lng=-171.52950072982412\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 959,
              "unit": " ",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            },
            {
              "layer_id": "cclf3_0_polygon",
              "source_objectid": 601,
              "unit": "Coronae",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 884,
              "unit": "Coronae",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": [
            {
              "table_id": "08_volcanic_fields",
              "stable_id": "9add49cc45674a974e01c17d8c77e01ee4824cd21b5b79db771e42c56f01eb98",
              "original_oid": "70",
              "category": "volcanic_field",
              "relation": "inside"
            }
          ]
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 159528.20700082273,
            "nearest_centers": [
              {
                "name": "Shushan",
                "stable_id": "ca88a4461a31b5ee903f8c9373b1c026ad8b29bde6c88d8ea061c36f957c1c0d",
                "center_distance_m": 159528.20700082273,
                "reported_diameter_km": 8.5,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 155724.0778736508,
            "nearest_centers": [
              {
                "name": "Shushan",
                "stable_id": "29edcbf754bf1a88270e5da7b6eea6f79a8e8b7b6bfe2c8eff211f9dbfd2142e",
                "center_distance_m": 155724.0778736508,
                "reported_diameter_km": 8.4,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-42.55960563341656\u0026lng=71.39341734490246\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 1186,
              "unit": "pl3",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 264,
              "unit": "Plains3",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": []
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 234635.55666349118,
            "nearest_centers": [
              {
                "name": "Inkeri",
                "stable_id": "1282d7b7038f60a550360d8b4e5b46d08a793f10e8f1f6314a8dbadf705a6714",
                "center_distance_m": 234635.55666349118,
                "reported_diameter_km": 10.1,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 227674.43479870103,
            "nearest_centers": [
              {
                "name": "Inkeri",
                "stable_id": "3ecec45297c8c3ed382bfa7b9b799e423c068481042ff735ca862e90b7d7f04a",
                "center_distance_m": 227674.43479870103,
                "reported_diameter_km": 9.3,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-30.4488216630803\u0026lng=-136.77010541323364\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 1237,
              "unit": " ",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            },
            {
              "layer_id": "cclf3_0_polygon",
              "source_objectid": 485,
              "unit": "Coronae",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 768,
              "unit": "Coronae",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": [
            {
              "table_id": "08_volcanic_fields",
              "stable_id": "d4822dd337840fa7538a399fe0d7a87e940620c8767baa06cd6da63505024fa7",
              "original_oid": "5",
              "category": "volcanic_field",
              "relation": "inside"
            }
          ]
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 306543.2611080023,
            "nearest_centers": [
              {
                "name": "Behn",
                "stable_id": "45b3150c40e80da854b00f6eca66bc5ffade37769b502446bf3cf4f917523b58",
                "center_distance_m": 306543.2611080023,
                "reported_diameter_km": 25.4,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 300258.6199284451,
            "nearest_centers": [
              {
                "name": "Behn",
                "stable_id": "49650a14624eaa30f702f998bdb0530e8603e04365f62376b8c697ac4e0d7b8d",
                "center_distance_m": 300258.6199284451,
                "reported_diameter_km": 25.8,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-35.16537458252124\u0026lng=140.80862569812558\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "shield_0_polygon",
              "source_objectid": 623,
              "unit": "Shields",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            },
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 1008,
              "unit": " ",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 1857,
              "unit": "Shields",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": [
            {
              "table_id": "08_volcanic_fields",
              "stable_id": "6fd668c1331fd943dd6c2acb6bbf76a4c86be39786e13450664bb6014795d884",
              "original_oid": "102",
              "category": "volcanic_field",
              "relation": "inside"
            }
          ]
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 398478.2029293482,
            "nearest_centers": [
              {
                "name": "Erxleben",
                "stable_id": "035f78810c30e711c241f248bba0a618de79d820c86cd72d96d552624ece4235",
                "center_distance_m": 398478.2029293482,
                "reported_diameter_km": 31.6,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 402101.3360113371,
            "nearest_centers": [
              {
                "name": "Erxleben",
                "stable_id": "6094dd8e42f5d9940bba24f29872f8b8a410c9715be321e0fe6f4337804779bd",
                "center_distance_m": 402101.3360113371,
                "reported_diameter_km": 31.7,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-47.864171758569356\u0026lng=35.86788640431579\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 1186,
              "unit": "pl3",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 264,
              "unit": "Plains3",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": []
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 350880.60086950014,
            "nearest_centers": [
              {
                "name": "Inkeri",
                "stable_id": "1282d7b7038f60a550360d8b4e5b46d08a793f10e8f1f6314a8dbadf705a6714",
                "center_distance_m": 350880.60086950014,
                "reported_diameter_km": 10.1,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 345014.9604862588,
            "nearest_centers": [
              {
                "name": "Inkeri",
                "stable_id": "3ecec45297c8c3ed382bfa7b9b799e423c068481042ff735ca862e90b7d7f04a",
                "center_distance_m": 345014.9604862588,
                "reported_diameter_km": 9.3,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-30.87775883246431\u0026lng=-133.54992682946758\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "rifts2_0_polygon",
              "source_objectid": 3,
              "unit": "Rift",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            },
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 231,
              "unit": " ",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 3,
              "unit": "Rift",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": []
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 269198.2095804587,
            "nearest_centers": [
              {
                "name": "Daphne",
                "stable_id": "8bad2862f85fd1cd647ca0f92f25ce0d176849682cc294b1421c516f0df75582",
                "center_distance_m": 269198.2095804587,
                "reported_diameter_km": 15.5,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 269198.2095804587,
            "nearest_centers": [
              {
                "name": "Daphne",
                "stable_id": "885604e6bf3b95da9618ffd8abb15d384976bfbb67550447ebb1c7b85967c0fd",
                "center_distance_m": 269198.2095804587,
                "reported_diameter_km": 15.5,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=39.8089667097717\u0026lng=-76.87862037531829\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 1114,
              "unit": " ",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            },
            {
              "layer_id": "folds2_0_polygon",
              "source_objectid": 24,
              "unit": "Fold belt",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 1019,
              "unit": "Fold belt",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": []
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 442114.2063895939,
            "nearest_centers": [
              {
                "name": "Cleopatra",
                "stable_id": "72e81dc2b9a58b2d02ea46f64ad12ed1530c6c72c5d6b0e2af29ae3ab82faa16",
                "center_distance_m": 442114.2063895939,
                "reported_diameter_km": 105.0,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 433941.5482012874,
            "nearest_centers": [
              {
                "name": "Cleopatra",
                "stable_id": "98facc8fbe90c1b8b0d80d6df45b56c2c68803b33f3493ca265cb5f1a256a45a",
                "center_distance_m": 433941.5482012874,
                "reported_diameter_km": 105.0,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=68.19760890060373\u0026lng=-1.7533860248091173\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 1186,
              "unit": "pl3",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 264,
              "unit": "Plains3",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": []
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 330204.17869280156,
            "nearest_centers": [
              {
                "name": "Leah",
                "stable_id": "c90c4acdd9e00c132a470ce81fe0c441792506ff2f636adeff59eb1d58978bac",
                "center_distance_m": 330204.17869280156,
                "reported_diameter_km": 12.0,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 330204.17869280156,
            "nearest_centers": [
              {
                "name": "Leah",
                "stable_id": "cdef3335eb9fd5a23fca62b9585475986221f6eb21cad84aec43774394dbe5be",
                "center_distance_m": 330204.17869280156,
                "reported_diameter_km": 14.3,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-37.26692646507836\u0026lng=-171.4505782345862\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 1240,
              "unit": "ps",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 290,
              "unit": "Plains4",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": [
            {
              "table_id": "08_volcanic_fields",
              "stable_id": "e2c08f860d96619ef43f117ec1710c630300a7f8ebc29655e3dc41f54225aeb1",
              "original_oid": "4",
              "category": "volcanic_field",
              "relation": "inside"
            }
          ]
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 107888.97329379503,
            "nearest_centers": [
              {
                "name": "",
                "stable_id": "aaee3d665ce9adc1b1c16619e1610567d554abaae83ff2f794d10dfa76072cf8",
                "center_distance_m": 107888.97329379503,
                "reported_diameter_km": 2.6,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 106839.41923716947,
            "nearest_centers": [
              {
                "name": "unnamed",
                "stable_id": "b12cf6702cb5feda3236fb35869bbf91a022b7a98b734b63448f592c213c4584",
                "center_distance_m": 106839.41923716947,
                "reported_diameter_km": 4.2,
                "diameter_semantics": "equivalent_single_crater_diameter_for_field"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-41.81517118578134\u0026lng=148.26353749245405\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "shield_0_polygon",
              "source_objectid": 587,
              "unit": "Shields",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            },
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 780,
              "unit": " ",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            },
            {
              "layer_id": "cclf3_0_polygon",
              "source_objectid": 582,
              "unit": "Coronae",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 865,
              "unit": "Coronae",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": [
            {
              "table_id": "08_volcanic_fields",
              "stable_id": "27ca650f79fa6349ecdd04a58f601a27006a8a21f266d9762184f598e3fdc65c",
              "original_oid": "93",
              "category": "volcanic_field",
              "relation": "inside"
            }
          ]
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 516086.0494871497,
            "nearest_centers": [
              {
                "name": "Kosi",
                "stable_id": "955c4884d45fbfc1aa1b99194986510c98d28f2955e295e15ce331eaf2c865f9",
                "center_distance_m": 516086.0494871497,
                "reported_diameter_km": 7.7,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 511992.2550687102,
            "nearest_centers": [
              {
                "name": "Kosi",
                "stable_id": "b6ba0db2550a5bf9fc186a23a8e36aad08f808d19740732baec4f35786743b83",
                "center_distance_m": 511992.2550687102,
                "reported_diameter_km": 7.2,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-39.078735479665774\u0026lng=54.321103638843205\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 1233,
              "unit": " ",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 1295,
              "unit": "Volcano",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": []
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 285986.3954473884,
            "nearest_centers": [
              {
                "name": "Bernadette",
                "stable_id": "a1bda8edc8fb585c4a5d89a46fedd57c8f8182a3b701ab141e9a72df4d8ccc9e",
                "center_distance_m": 285986.3954473884,
                "reported_diameter_km": 12.8,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 285955.90609389363,
            "nearest_centers": [
              {
                "name": "Bernadette",
                "stable_id": "ac3418c1eabd846819cd35d33bd4076b56e35f743a82f43b8d7a22a0fa1dedb5",
                "center_distance_m": 285955.90609389363,
                "reported_diameter_km": 13.5,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-46.627071511769785\u0026lng=-70.45801854237669\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 2,
              "unit": "pl2",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 57,
              "unit": "Plains2",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": []
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 477439.03941798804,
            "nearest_centers": [
              {
                "name": "Grazina",
                "stable_id": "9d23e2b8a7c1ac132556cfb6379615e8a3168e30ba472c0793038792787a1016",
                "center_distance_m": 477439.03941798804,
                "reported_diameter_km": 16.5,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 474266.8680758211,
            "nearest_centers": [
              {
                "name": "Grazina",
                "stable_id": "6d9786f3eb44342b0f5a77d16b370e8577350893c84f3c2477af0372d99fa7ad",
                "center_distance_m": 474266.8680758211,
                "reported_diameter_km": 15.6,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=73.96733316946757\u0026lng=-7.735812221421497\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 1186,
              "unit": "pl3",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 264,
              "unit": "Plains3",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": []
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 273416.53368757624,
            "nearest_centers": [
              {
                "name": "Ulpu",
                "stable_id": "1812618d1a75e07bf7a614304b8e40d9e486635c3c689ef4087a79624daa8190",
                "center_distance_m": 273416.53368757624,
                "reported_diameter_km": 7.0,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 271416.1680300651,
            "nearest_centers": [
              {
                "name": "Ulpu",
                "stable_id": "022cc1da122d247e809e1c18abb8a6b40eb6dc1fa7e7e457b9ff1e7353eb3cee",
                "center_distance_m": 271416.1680300651,
                "reported_diameter_km": 8.3,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-38.20097663635678\u0026lng=-179.85205308268593\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 718,
              "unit": "ps",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 146,
              "unit": "Plains4",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": [
            {
              "table_id": "08_volcanic_fields",
              "stable_id": "e56d05b7793c2d6f01938eba2a72a48d6c79c73c800c97a5865041e656fa6b50",
              "original_oid": "64",
              "category": "volcanic_field",
              "relation": "inside"
            }
          ]
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 338818.0839482269,
            "nearest_centers": [
              {
                "name": "Amanda",
                "stable_id": "fe6ff09a461190fd03b178faee2809fb36f57dd334ce47c456beced29bf88c2b",
                "center_distance_m": 338818.0839482269,
                "reported_diameter_km": 12.5,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 344277.0997660789,
            "nearest_centers": [
              {
                "name": "Amanda",
                "stable_id": "c8314fc924086f2e21f1848bb3cc9847bdd80e5c32ae933c36ead400da65aa3e",
                "center_distance_m": 344277.0997660789,
                "reported_diameter_km": 14.8,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-30.093741224848507\u0026lng=90.92914511419626\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 1239,
              "unit": "pl3",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 2239,
              "unit": "Plains3",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": []
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 87549.832791191,
            "nearest_centers": [
              {
                "name": "Valadon",
                "stable_id": "c087693a494b90b054f88877b2b2390f2977ca0781ab53349663b25fee8e2ae7",
                "center_distance_m": 87549.832791191,
                "reported_diameter_km": 25.2,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 82398.7482058909,
            "nearest_centers": [
              {
                "name": "Valadon",
                "stable_id": "f801e2942fa02eeef4f0a80d39f2831467e45338fb005a828f083f638fc370de",
                "center_distance_m": 82398.7482058909,
                "reported_diameter_km": 26.2,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-49.8506803487668\u0026lng=167.37272268271695\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "shield_0_polygon",
              "source_objectid": 665,
              "unit": "Shields",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            },
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 957,
              "unit": " ",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            },
            {
              "layer_id": "lvonly_0_polygon",
              "source_objectid": 127,
              "unit": "Volcano",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            },
            {
              "layer_id": "flow_0_polygon",
              "source_objectid": 48,
              "unit": "Flow field",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 1299,
              "unit": "Volcano",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": [
            {
              "table_id": "08_volcanic_fields",
              "stable_id": "4de23b5b344ce3e263c7998c3ab09838560dc9bc0230a8f10a354f4ba8758f55",
              "original_oid": "30",
              "category": "volcanic_field",
              "relation": "inside"
            }
          ]
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 244836.8355049147,
            "nearest_centers": [
              {
                "name": "Alcott",
                "stable_id": "751934819b41dbae21a5594ae71a8a652b8d38d74f5a10f5229af4accb689f9d",
                "center_distance_m": 244836.8355049147,
                "reported_diameter_km": 66.0,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 244685.5603014086,
            "nearest_centers": [
              {
                "name": "Alcott",
                "stable_id": "9151bfec3c0c65e4f6bf488fdc780d0cb557e9769df9e1ba009411786a697c3b",
                "center_distance_m": 244685.5603014086,
                "reported_diameter_km": 62.7,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-58.61712813310723\u0026lng=-9.767208166810178\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "shield_0_polygon",
              "source_objectid": 210,
              "unit": "Shields",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            },
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 414,
              "unit": " ",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 1494,
              "unit": "Shields",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": [
            {
              "table_id": "08_volcanic_fields",
              "stable_id": "6760d0d0595678073ad4fc8d1f7764fb49d676343a628809734dcbb019d54234",
              "original_oid": "347",
              "category": "volcanic_field",
              "relation": "inside"
            }
          ]
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 290885.6913805829,
            "nearest_centers": [
              {
                "name": "Audrey",
                "stable_id": "73801e1521e53fd8c13d2722cea8f868ff0d9af8ff31088bef6c249bdb13f549",
                "center_distance_m": 290885.6913805829,
                "reported_diameter_km": 15.2,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 290885.6913805829,
            "nearest_centers": [
              {
                "name": "Audrey",
                "stable_id": "0c94a509e92119cb89acdb7e918fb37cfc6824661404b9fb9bc01d2659f98a44",
                "center_distance_m": 290885.6913805829,
                "reported_diameter_km": 15.3,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=26.334673856625358\u0026lng=-13.090127622996533\u0026z=8"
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
      },
      "map_context": {
        "geology": {
          "status": "assessed",
          "memberships": [
            {
              "layer_id": "plains_0_polygon",
              "source_objectid": 1186,
              "unit": "pl3",
              "relation": "inside",
              "accuracy_m": 225,
              "derivation": "individual_feature_class"
            }
          ],
          "processing_comparisons": [
            {
              "layer_id": "venusgeology2",
              "source_objectid": 264,
              "unit": "Plains3",
              "relation": "inside",
              "accuracy_m": 5000,
              "derivation": "derived_5000m_clustered_tapestry"
            }
          ]
        },
        "volcanic": {
          "status": "assessed",
          "memberships": []
        },
        "impacts": [
          {
            "table_id": "usgs_craters",
            "status": "available",
            "minimum_distance_m": 482887.8014070284,
            "nearest_centers": [
              {
                "name": "Ulpu",
                "stable_id": "1812618d1a75e07bf7a614304b8e40d9e486635c3c689ef4087a79624daa8190",
                "center_distance_m": 482887.8014070284,
                "reported_diameter_km": 7.0,
                "diameter_semantics": "catalog_diameter_largest_member_for_M"
              }
            ]
          },
          {
            "table_id": "lpi_main",
            "status": "available",
            "minimum_distance_m": 479995.1341728688,
            "nearest_centers": [
              {
                "name": "Ulpu",
                "stable_id": "022cc1da122d247e809e1c18abb8a6b40eb6dc1fa7e7e457b9ff1e7353eb3cee",
                "center_distance_m": 479995.1341728688,
                "reported_diameter_km": 8.3,
                "diameter_semantics": "area_equivalent_rim_diameter"
              }
            ]
          }
        ],
        "physical_association_qualified": false
      },
      "terrain_viewer_url": "https://vgis.elte.hu/?nl=0\u0026proj=plate\u0026lat=-40.19174342218558\u0026lng=-179.51397960208416\u0026z=8"
    }
  ]
};
