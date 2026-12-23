import { CARDINAL_ROTATIONS } from './shared';

export default {
  id: 'pushable',
  label: 'Pushable Block',
  queueType: 'Pushable',
  title: 'Retail Variant Block Generator',
  category: 'items',
  fields: ['category', 'model', 'selection'],
  defaults: {
    blockId: 'my_addon',
    blockName: 'retail_grocery_block',
    blockDisplayName: 'Custom Retail Grocery Block',
    blockGeometry: 'custom_block_geo',
    blockTexture: 'custom_block_texture',
  },
  build({ data, id, name, displayName, geo, materials, box }) {
    const defaultSelectionBox = '{\n  "origin": [-8, 0, -8],\n  "size": [16, 16, 16]\n}';
    const variant0SelectionBox = '{\n  "origin": [-3, 0, -2],\n  "size": [5, 6.25, 4]\n}';
    const variant123SelectionBox = '{\n  "origin": [-6, 0, 7],\n  "size": [12, 14, 1]\n}';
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
            "goobli:variant": [0, 1, 2, 3]
          }
        },
        "components": {
          "minecraft:display_name": displayName,
          "minecraft:geometry": {
            "identifier": `geometry.${geo}`,
            "bone_visibility": {
              "main": true,
              "in_one": false,
              "in_two": false
            }
          },
          "minecraft:material_instances": materials,
          "minecraft:item_visual": {
            "geometry": `geometry.${geo}_item`,
            "material_instances": materials
          },
          "minecraft:collision_box": false,
          "minecraft:selection_box": box('selectionBox', defaultSelectionBox),
          "minecraft:light_dampening": 0,
          "minecraft:light_emission": 0,
          "minecraft:custom_components": [
            "goobli:retailGrocery"
          ]
        },
        "permutations": [
          {
            "condition": "q.block_state('goobli:variant') == 0",
            "components": {
              "minecraft:geometry": {
                "identifier": `geometry.${geo}`,
                "bone_visibility": {
                  "main": true,
                  "in_one": false,
                  "in_two": false
                }
              },
              "minecraft:selection_box": box('selectionBox', variant0SelectionBox)
            }
          },
          {
            "condition": "q.block_state('goobli:variant') == 1",
            "components": {
              "minecraft:geometry": {
                "identifier": `geometry.${geo}`,
                "bone_visibility": {
                  "main": false,
                  "in_one": true,
                  "in_two": false
                }
              },
              "minecraft:selection_box": box('selectionBox', variant123SelectionBox)
            }
          },
          {
            "condition": "q.block_state('goobli:variant') == 2",
            "components": {
              "minecraft:geometry": {
                "identifier": `geometry.${geo}`,
                "bone_visibility": {
                  "main": false,
                  "in_one": true,
                  "in_two": true
                }
              },
              "minecraft:selection_box": box('selectionBox', variant123SelectionBox)
            }
          },
          {
            "condition": "q.block_state('goobli:variant') == 3",
            "components": {
              "minecraft:geometry": {
                "identifier": `geometry.${geo}`,
                "bone_visibility": {
                  "main": false,
                  "in_one": false,
                  "in_two": true
                }
              },
              "minecraft:selection_box": box('selectionBox', variant123SelectionBox)
            }
          },
          ...CARDINAL_ROTATIONS
        ]
      }
    };
  },
};
