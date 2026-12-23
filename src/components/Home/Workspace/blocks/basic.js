import { CARDINAL_ROTATIONS } from './shared';

export default {
  id: 'basic',
  label: 'Basic Block',
  queueType: 'Basic',
  title: 'Custom Block Generator',
  category: 'construction',
  fields: ['category', 'group', 'model', 'collision', 'selection'],
  defaults: {
    blockId: 'my_addon',
    blockName: 'custom_block',
    blockDisplayName: 'Custom Block',
    blockGroup: 'custom_block_group',
    blockGeometry: 'custom_block_geo',
    blockTexture: 'custom_block_texture',
  },
  build({ data, id, name, displayName, group, geo, materials, box }) {
    const defaultBox = '{\n  "origin": [-8, 0, -8],\n  "size": [16, 16, 16]\n}';
    return {
      "format_version": "1.21.20",
      "minecraft:block": {
        "description": {
          "identifier": `${id}:${name}`,
          "menu_category": {
            "category": data.blockGroupMenu,
            "group": `itemGroup.name.${group}`
          },
          "traits": {
            "minecraft:placement_direction": {
              "enabled_states": [
                "minecraft:cardinal_direction"
              ]
            }
          }
        },
        "permutations": [
          ...CARDINAL_ROTATIONS
        ],
        "components": {
          "minecraft:display_name": displayName,
          "minecraft:geometry": `geometry.${geo}`,
          "minecraft:material_instances": materials,
          "minecraft:collision_box": box('collisionBox', defaultBox),
          "minecraft:selection_box": box('selectionBox', defaultBox),
          "minecraft:light_dampening": 0,
          "minecraft:light_emission": 0
        }
      }
    };
  },
};
