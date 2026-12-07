export const SCENE_WIDTH = 1280;
export const SCENE_HEIGHT = 720;

export const FLOOR_BOUNDS = {
  minX: 160,
  maxX: 1120,
  minY: 458,
  maxY: 590,
};

export const CHARACTER_SPEED = 360;

export const ITEMS = {
  magnifier: {
    id: 'magnifier',
    name: 'Brass Magnifier',
    shortHint: 'Inspect tiny clues',
  },
  winding_key: {
    id: 'winding_key',
    name: 'Clock Winding Key',
    shortHint: 'Winds old gears',
  },
  desk_key: {
    id: 'desk_key',
    name: 'Ornate Desk Key',
    shortHint: 'Unlocks mahogany drawer',
  },
  pocket_watch: {
    id: 'pocket_watch',
    name: 'Silver Keepsake Watch',
    shortHint: 'Secret family heirloom',
  },
  secret_letter: {
    id: 'secret_letter',
    name: 'Secret Letter',
    shortHint: "Grandfather's testament",
  },
};

export const HOTSPOTS = [
  {
    id: 'caretaker',
    label: 'Caretaker Pak Darmo',
    bounds: { x: 252, y: 298, w: 122, h: 196 },
    walkTo: { x: 392, y: 505 },
    facing: -1,
    marker: { x: 312, y: 290 },
    defaultVerb: 'TALK',
  },
  {
    id: 'bookshelf',
    label: 'Teak Bookshelf & Magnifier',
    bounds: { x: 432, y: 126, w: 168, h: 320 },
    walkTo: { x: 514, y: 478 },
    facing: -1,
    marker: { x: 516, y: 274 },
    defaultVerb: 'EXAMINE',
  },
  {
    id: 'rug_corner',
    label: 'Curled Batik Rug Corner',
    bounds: { x: 486, y: 474, w: 148, h: 66 },
    walkTo: { x: 560, y: 484 },
    facing: 1,
    marker: { x: 560, y: 496 },
    defaultVerb: 'SEARCH',
  },
  {
    id: 'clock',
    label: 'Grandfather Clock',
    bounds: { x: 636, y: 112, w: 116, h: 338 },
    walkTo: { x: 694, y: 476 },
    facing: -1,
    marker: { x: 694, y: 186 },
    defaultVerb: 'EXAMINE',
  },
  {
    id: 'painting',
    label: 'Merapi Mountain Painting',
    bounds: { x: 786, y: 134, w: 168, h: 124 },
    walkTo: { x: 866, y: 474 },
    facing: 1,
    marker: { x: 870, y: 196 },
    defaultVerb: 'EXAMINE',
  },
  {
    id: 'globe',
    label: 'Antique Brass Globe',
    bounds: { x: 794, y: 314, w: 108, h: 146 },
    walkTo: { x: 842, y: 486 },
    facing: 1,
    marker: { x: 848, y: 356 },
    defaultVerb: 'INSPECT',
  },
  {
    id: 'desk_lamp',
    label: "Brass Banker's Lamp",
    bounds: { x: 1004, y: 244, w: 94, h: 112 },
    walkTo: { x: 966, y: 505 },
    facing: 1,
    marker: { x: 1051, y: 266 },
    defaultVerb: 'TOGGLE',
  },
  {
    id: 'desk_drawer',
    label: 'Mahogany Desk Drawer',
    bounds: { x: 964, y: 358, w: 176, h: 120 },
    walkTo: { x: 944, y: 492 },
    facing: 1,
    marker: { x: 1048, y: 404 },
    defaultVerb: 'UNLOCK',
  },
];

export const PALETTE = {
  wallDark: '#241a18',
  wallMid: '#372620',
  wainscot: '#493025',
  floorDark: '#231712',
  floorLight: '#3a261b',
  nightSky: '#111c33',
  moonGlow: '#6c8ec4',
  amberLight: '#f6bd60',
  brass: '#dfb163',
  mahogany: '#5b2b20',
  mahoganyLight: '#7c3f2e',
  batikRed: '#7e2625',
  batikGold: '#d5a04a',
  rakaCoat: '#d39543',
  rakaScarf: '#a7312e',
  darmoShirt: '#d8ceb8',
  darmoVest: '#2e3b46',
};
