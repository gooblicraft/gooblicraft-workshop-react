import { CARDINAL_ROTATIONS } from './shared';

export default {
  id: 'vertical1x2',
  label: '1x2 Vertical Block',
  queueType: '1x2 Vertical',
  title: '1x2 Vertical Block Generator',
  category: 'items',
  fields: ['category', 'model', 'collision', 'selection'],
  defaults: {
    blockId: 'my_addon',
    blockName: 'custom_1by2_block',
    blockDisplayName: 'Custom 1x2 Vertical Block',
    blockGeometry: 'custom_block_geo',
    blockTexture: 'custom_block_texture',
  },
  build({ data, id, name, displayName, geo, materials, box }) {
    const defaultBox = '{\n  "origin": [-8, 0, 6],\n  "size": [16, 16, 2]\n}';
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
              "bottom",
              "top"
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
              "top": "q.block_state('goobli:block_states') == 'top'",
              "bottom": "q.block_state('goobli:block_states') == 'bottom'"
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
            "goobli:place1x2_v"
          ]
        }
      }
    };
  },
};
