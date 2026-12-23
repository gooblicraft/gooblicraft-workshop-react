import { CARDINAL_ROTATIONS } from './shared';

export default {
  id: 'horizontal2x2',
  label: '2x2 Horizontal Block',
  queueType: '2x2 Horizontal',
  title: 'Horizontal 2x2 Block Generator',
  category: 'items',
  fields: ['category', 'model', 'selection'],
  defaults: {
    blockId: 'goobli',
    blockName: 'horizontal_block_2x2',
    blockDisplayName: 'Horizontal 2x2 Block',
    blockGeometry: 'horizontal_block_2x2',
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
            "goobli:block_states": [
              "front_left",
              "front_right",
              "back_left",
              "back_right"
            ]
          }
        },
        "permutations": [
          ...CARDINAL_ROTATIONS
        ],
        "components": {
          "minecraft:display_name": displayName,
          "minecraft:geometry": {
            "identifier": `geometry.${geo}`,
            "bone_visibility": {
              "front_left": "q.block_state('goobli:block_states') == 'front_left'",
              "front_right": "q.block_state('goobli:block_states') == 'front_right'",
              "back_left": "q.block_state('goobli:block_states') == 'back_left'",
              "back_right": "q.block_state('goobli:block_states') == 'back_right'"
            }
          },
          "minecraft:material_instances": materials,
          "minecraft:item_visual": {
            "geometry": `geometry.${geo}_item`,
            "material_instances": materials
          },
          "minecraft:collision_box": true,
          "minecraft:selection_box": box('selectionBox', defaultSelectionBox),
          "minecraft:light_dampening": 0,
          "minecraft:light_emission": 0,
          "minecraft:custom_components": [
            "goobli:place2x2_h"
          ]
        }
      }
    };
  },
};
