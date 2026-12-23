export default {
  id: 'slab',
  label: 'Slab Block',
  queueType: 'Slab',
  title: 'Slab Block Generator',
  fields: ['group'],
  compact: false, // slab JSON keeps arrays expanded
  defaults: {
    blockId: 'goobli',
    blockName: 'slab_block',
    blockDisplayName: 'Slab Block',
    blockGroup: 'slab',
    blockTexture: 'default_texture',
  },
  build({ id, name, displayName, group, materials }) {
    return {
      "format_version": "1.20.80",
      "minecraft:block": {
        "description": {
          "identifier": `${id}:${name}`,
          "menu_category": {
            "category": "construction",
            "group": `itemGroup.name.${group}`
          },
          "traits": {
            "minecraft:placement_position": {
              "enabled_states": [
                "minecraft:vertical_half"
              ]
            }
          },
          "states": {
            "kai:double": [
              false,
              true
            ],
            "kai:waterlogged": [
              false,
              true
            ]
          }
        },
        "permutations": [
          {
            "condition": "q.block_state('minecraft:vertical_half') == 'bottom' && !q.block_state('kai:double')",
            "components": {
              "minecraft:collision_box": {
                "origin": [-8, 0, -8],
                "size": [16, 8, 16]
              },
              "minecraft:selection_box": {
                "origin": [-8, 0, -8],
                "size": [16, 8, 16]
              }
            }
          },
          {
            "condition": "q.block_state('minecraft:vertical_half') == 'top' && !q.block_state('kai:double')",
            "components": {
              "minecraft:collision_box": {
                "origin": [-8, 8, -8],
                "size": [16, 8, 16]
              },
              "minecraft:selection_box": {
                "origin": [-8, 8, -8],
                "size": [16, 8, 16]
              }
            }
          },
          {
            "condition": "q.block_state('kai:double')",
            "components": {
              "minecraft:geometry": "minecraft:geometry.full_block",
              "minecraft:custom_components": ["kai:on_player_destroy"]
            }
          }
        ],
        "components": {
          "minecraft:display_name": displayName,
          "minecraft:destructible_by_mining": {
            "seconds_to_destroy": 7
          },
          "minecraft:destructible_by_explosion": {
            "explosion_resistance": 6
          },
          "minecraft:geometry": {
            "identifier": "geometry.slab",
            "bone_visibility": {
              "bottom_slab": "q.block_state('minecraft:vertical_half') == 'bottom'",
              "top_slab": "q.block_state('minecraft:vertical_half') == 'top'"
            }
          },
          "minecraft:custom_components": ["kai:on_interact"],
          "minecraft:material_instances": materials
        }
      }
    };
  },
};
