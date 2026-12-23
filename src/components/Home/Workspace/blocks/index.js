import basic from './basic';
import slab from './slab';
import rotatable from './rotatable';
import pushable from './pushable';
import vertical1x2 from './vertical1x2';
import vertical2x2 from './vertical2x2';
import horizontable from './horizontable';
import horizontal1x2 from './horizontal1x2';
import horizontal2x2 from './horizontal2x2';

// Sidebar order. To add a block type: create its file, then list it here.
export const BLOCK_TYPES = [basic, slab, rotatable, pushable, vertical1x2, vertical2x2, horizontable, horizontal1x2, horizontal2x2];
