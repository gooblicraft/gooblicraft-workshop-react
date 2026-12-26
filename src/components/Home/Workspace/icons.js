const files = import.meta.glob('../../../assets/workspace/*.png', { eager: true, import: 'default' });
export const icon = (name) => files[`../../../assets/workspace/${name}.png`];
