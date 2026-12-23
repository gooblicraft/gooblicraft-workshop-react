import { CARDINAL_ROTATIONS } from './shared';

export default {
  id: 'rotatable',
  label: 'Rotatable Block',
  queueType: 'Rotatable',
  title: 'Rotatable Block Generator',
  category: 'items',
  fields: ['category', 'model', 'collision', 'selection'],
  defaults: {
    blockId: 'my_addon',
    blockName: 'custom_rotatable_block',
    blockDisplayName: 'Custom Rotatable Block',
    blockGeometry: 'custom_block_geo',
    blockTexture: 'custom_block_texture',
  },
  build({ data, id, name, displayName, geo, materials, box }) {
    const defaultBox = '{\n  "origin": [-8, 0, -8],\n  "size": [16, 16, 16]\n}';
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
            "goobli:variant": [0, 1, 2]
          }
        },
        "permutations": [
          ...CARDINAL_ROTATIONS,
          {
            "condition": "q.block_state('goobli:variant') == 0",
            "components": {
              "minecraft:geometry": {
                "identifier": `geometry.${geo}`,
                "bone_visibility": {
                  "main": true,
                  "left": false,
                  "right": false
                }
              }
            }
          },
          {
            "condition": "q.block_state('goobli:variant') == 1",
            "components": {
              "minecraft:geometry": {
                "identifier": `geometry.${geo}`,
                "bone_visibility": {
                  "main": false,
                  "left": true,
                  "right": false
                }
              }
            }
          },
          {
            "condition": "q.block_state('goobli:variant') == 2",
            "components": {
              "minecraft:geometry": {
                "identifier": `geometry.${geo}`,
                "bone_visibility": {
                  "main": false,
                  "left": false,
                  "right": true
                }
              }
            }
          }
        ],
        "components": {
          [`tag:${name}`]: {},
          "minecraft:display_name": displayName,
          "minecraft:geometry": {
            "identifier": `geometry.${geo}`,
            "bone_visibility": {
              "main": true,
              "left": false,
              "right": false
            }
          },
          "minecraft:material_instances": materials,
          "minecraft:collision_box": box('collisionBox', defaultBox),
          "minecraft:selection_box": box('selectionBox', defaultBox),
          "minecraft:light_dampening": 0,
          "minecraft:light_emission": 0,
          "minecraft:custom_components": [
            "goobli:rotate"
          ]
        }
      }
    };
  },
};
