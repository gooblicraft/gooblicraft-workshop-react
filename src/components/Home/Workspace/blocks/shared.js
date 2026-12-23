export const CARDINAL_ROTATIONS = [
  {
    condition: "q.block_state('minecraft:cardinal_direction') == 'north'",
    components: { 'minecraft:transformation': { rotation: [0, 180, 0] } },
  },
  {
    condition: "q.block_state('minecraft:cardinal_direction') == 'south'",
    components: { 'minecraft:transformation': { rotation: [0, 0, 0] } },
  },
  {
    condition: "q.block_state('minecraft:cardinal_direction') == 'east'",
    components: { 'minecraft:transformation': { rotation: [0, 90, 0] } },
  },
  {
    condition: "q.block_state('minecraft:cardinal_direction') == 'west'",
    components: { 'minecraft:transformation': { rotation: [0, -90, 0] } },
  },
];

function parseBox(text, fallback) {
  const source = (text || '').trim() ? text : fallback;
  if (typeof source !== 'string') return source;
  try {
    return JSON.parse(source);
  } catch {
    return 'Invalid JSON';
  }
}

function buildMaterials(data, defaultTexture) {
  const materials = {};
  data.materialInstances.forEach((inst) => {
    materials[inst.materialName.trim() || 'material_name'] = {
      texture: inst.texture || 'texture_name',
      render_method: inst.renderMethod || 'opaque',
    };
  });
  materials['*'] = { texture: defaultTexture, render_method: data.blockRender };
  return materials;
}

export function buildBlockJson(type, data) {
  const d = type.defaults;
  const tex = data.blockTexture || d.blockTexture;
  return type.build({
    data,
    tex,
    id: data.blockId || d.blockId,
    name: data.blockName || d.blockName,
    displayName: data.blockDisplayName || d.blockDisplayName,
    group: data.blockGroup || d.blockGroup,
    geo: data.blockGeometry || d.blockGeometry,
    materials: buildMaterials(data, tex),
    box: (field, fallback) => parseBox(data[field], fallback),
  });
}

// Keeps hitboxes and [x, y, z] arrays on one line.
export function formatBlockJson(type, data) {
  const json = buildBlockJson(type, data);
  if (type.compact === false) return JSON.stringify(json, null, 2);

  const boxes = [];
  const marked = JSON.stringify(json, (key, value) => {
    if (key === 'minecraft:collision_box' || key === 'minecraft:selection_box') {
      return `@@BOX${boxes.push(JSON.stringify(value)) - 1}@@`;
    }
    return value;
  }, 2);

  return marked
    .replace(/"@@BOX(\d+)@@"/g, (_, i) => boxes[i])
    .replace(/\[\s*([\d.-]+),\s*([\d.-]+),\s*([\d.-]+)\s*\]/g, '[$1, $2, $3]');
}
