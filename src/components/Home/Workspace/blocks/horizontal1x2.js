import { CARDINAL_ROTATIONS } from './shared';

export default {
  id: 'horizontal1x2',
  label: '1x2 Horizontal Block',
  queueType: '1x2 Horizontal',
  title: '1x2 Horizontal Block Generator',
  category: 'items',
  fields: ['category', 'model', 'collision', 'selection'],
  defaults: {
    blockId: 'my_addon',
    blockName: 'custom_horizontal_block',
    blockDisplayName: 'Custom 1x2 Horizontal Block',
    blockGeometry: 'custom_block_geo',
    blockTexture: 'custom_block_texture',
  },
  build({ data, id, name, displayName, geo, materials, box }) {
    const defaultBox = true;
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
              "left",
              "right"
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
              "left": "q.block_state('goobli:block_states') == 'left'",
              "right": "q.block_state('goobli:block_states') == 'right'"
            }
          },
          "minecraft:material_instances": materials,
          "minecraft:item_visual": {
            "geometry": `geometry.${geo}_item`,
            "material_instances": materials
          },
          "minecraft:collision_box": box('collisionBox', defaultBox),
          "minecraft:selection_box": box('selectionBox', defaultBox),
          "minecraft:light_dampening": 0,
          "minecraft:light_emission": 0,
          "minecraft:custom_components": [
            "goobli:place1x2_h"
          ]
        }
      }
    };
  },
};
