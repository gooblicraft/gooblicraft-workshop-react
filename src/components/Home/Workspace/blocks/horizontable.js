import { CARDINAL_ROTATIONS } from './shared';

export default {
  id: 'horizontable',
  label: 'Horizontable Block',
  queueType: 'Horizontable',
  title: 'Connected Block Generator',
  category: 'items',
  fields: ['category', 'model', 'collision', 'selection'],
  defaults: {
    blockId: 'goobli',
    blockName: 'connected_block',
    blockDisplayName: 'Connected Block',
    blockGeometry: 'connected_block',
    blockTexture: 'default_texture',
  },
  build({ data, id, name, displayName, geo, materials, box }) {
    const defaultSelectionBox = '{\n  "origin": [-8, 0, -8],\n  "size": [16, 16, 16]\n}';
    return {
      "format_version": "1.21.70",
      "minecraft:block": {
        "description": {
          "identifier": `${id}:${name}`,
          "menu_category": {
            "category": data.blockGroupMenu
          },
          "traits": {
            "minecraft:placement_direction": {
              "enabled_states": [
                "minecraft:cardinal_direction"
              ]
            }
          },
          "states": {
            "gd:north_neighbor": [0, 1],
            "gd:east_neighbor": [0, 1],
            "gd:south_neighbor": [0, 1],
            "gd:west_neighbor": [0, 1]
          }
        },
        "permutations": [
          ...CARDINAL_ROTATIONS,
          {
            "condition": "(query.block_state('minecraft:cardinal_direction') == 'north' && query.block_state('gd:east_neighbor') && !query.block_state('gd:west_neighbor')) || (query.block_state('minecraft:cardinal_direction') == 'south' && query.block_state('gd:west_neighbor') && !query.block_state('gd:east_neighbor')) || (query.block_state('minecraft:cardinal_direction') == 'west' && query.block_state('gd:north_neighbor') && !query.block_state('gd:south_neighbor')) || (query.block_state('minecraft:cardinal_direction') == 'east' && query.block_state('gd:south_neighbor') && !query.block_state('gd:north_neighbor'))",
            "components": {
              "minecraft:geometry": {
                "identifier": `geometry.${geo}`,
                "bone_visibility": {
                  "single": false,
                  "left": true,
                  "mid": false,
                  "right": false
                }
              }
            }
          },
          {
            "condition": "(query.block_state('minecraft:cardinal_direction') == 'north' || query.block_state('minecraft:cardinal_direction') == 'south') && (query.block_state('gd:east_neighbor') && query.block_state('gd:west_neighbor')) || (query.block_state('minecraft:cardinal_direction') == 'west' || query.block_state('minecraft:cardinal_direction') == 'east') && (query.block_state('gd:north_neighbor') && query.block_state('gd:south_neighbor'))",
            "components": {
              "minecraft:geometry": {
                "identifier": `geometry.${geo}`,
                "bone_visibility": {
                  "single": false,
                  "left": false,
                  "mid": true,
                  "right": false
                }
              }
            }
          },
          {
            "condition": "(query.block_state('minecraft:cardinal_direction') == 'north' && query.block_state('gd:west_neighbor') && !query.block_state('gd:east_neighbor')) || (query.block_state('minecraft:cardinal_direction') == 'south' && query.block_state('gd:east_neighbor') && !query.block_state('gd:west_neighbor')) || (query.block_state('minecraft:cardinal_direction') == 'west' && query.block_state('gd:south_neighbor') && !query.block_state('gd:north_neighbor')) || (query.block_state('minecraft:cardinal_direction') == 'east' && query.block_state('gd:north_neighbor') && !query.block_state('gd:south_neighbor'))",
            "components": {
              "minecraft:geometry": {
                "identifier": `geometry.${geo}`,
                "bone_visibility": {
                  "single": false,
                  "left": false,
                  "mid": false,
                  "right": true
                }
              }
            }
          }
        ],
        "components": {
          [`tag:${id}_${name}`]: {},
          "minecraft:display_name": displayName,
          "minecraft:geometry": {
            "identifier": `geometry.${geo}`,
            "bone_visibility": {
              "single": true,
              "left": false,
              "mid": false,
              "right": false
            }
          },
          "minecraft:material_instances": materials,
          "minecraft:collision_box": box('collisionBox', defaultSelectionBox),
          "minecraft:selection_box": box('selectionBox', defaultSelectionBox),
          "minecraft:light_dampening": 0,
          "minecraft:light_emission": 0,
          "minecraft:custom_components": [
            "gd:horizontal_full_connected",
            "gd:horizontal_full_destroy"
          ]
        }
      }
    };
  },
};
