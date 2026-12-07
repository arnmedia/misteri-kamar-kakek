import { FLOOR_BOUNDS, ITEMS } from './config.js';
import { getHotspotAt } from './characterController.js';

export function computeCursorFeedback(state) {
  const { pointerX, pointerY } = state.ui;
  const hotspot = getHotspotAt(pointerX, pointerY);
  const heldId = state.selectedItemId;
  const heldItem = heldId ? ITEMS[heldId] : null;

  if (hotspot) {
    if (heldItem) {
      return {
        hotspotId: hotspot.id,
        verb: `USE ${heldItem.name.toUpperCase()}`,
        text: `Use ${heldItem.name} on ${hotspot.label}`,
        useMode: true,
        cursorCss: 'pointer',
      };
    }

    const dynamicVerb = resolveDynamicActionText(state, hotspot);
    return {
      hotspotId: hotspot.id,
      verb: dynamicVerb.verb,
      text: dynamicVerb.text,
      useMode: false,
      cursorCss: 'pointer',
    };
  }

  if (heldItem) {
    return {
      hotspotId: null,
      verb: 'HOLDING',
      text: `Holding ${heldItem.name} — click a hotspot in the study to use it (or click slot to put away)`,
      useMode: true,
      cursorCss: 'grab',
    };
  }

  if (pointerY >= FLOOR_BOUNDS.minY - 25 && pointerY <= FLOOR_BOUNDS.maxY + 25) {
    return {
      hotspotId: null,
      verb: 'WALK',
      text: 'Click across the study floorboards to walk Raka here',
      useMode: false,
      cursorCss: 'crosshair',
    };
  }

  return {
    hotspotId: null,
    verb: 'EXPLORE',
    text: "Move cursor over objects to inspect Grandfather Ardi's study",
    useMode: false,
    cursorCss: 'default',
  };
}

function resolveDynamicActionText(state, hotspot) {
  const { world } = state;
  switch (hotspot.id) {
    case 'caretaker':
      return { verb: 'TALK', text: 'Talk to Caretaker Pak Darmo' };
    case 'bookshelf':
      return world.tookMagnifier
        ? { verb: 'READ', text: "Re-read Grandfather's Teak Almanac" }
        : { verb: 'TAKE / READ', text: 'Take Brass Magnifier & read Almanac' };
    case 'rug_corner':
      if (!world.rugFoldedBack) return { verb: 'SEARCH', text: 'Lift curled corner of the Batik Rug' };
      if (!world.tookWindingKey) return { verb: 'TAKE', text: 'Pick up hidden Clock Winding Key' };
      return { verb: 'LOOK', text: 'Inspect folded Batik Rug corner' };
    case 'clock':
      return world.clockWound715
        ? { verb: 'LOOK', text: 'Inspect Grandfather Clock (running at 7:15)' }
        : { verb: 'EXAMINE', text: 'Examine stopped Grandfather Clock (12:00)' };
    case 'painting':
      if (!world.clockWound715) return { verb: 'EXAMINE', text: 'Examine Merapi Mountain Painting' };
      if (!world.paintingSafeOpen) return { verb: 'OPEN', text: 'Swing open tilted Merapi Painting!' };
      if (!world.tookDeskKey) return { verb: 'TAKE', text: 'Take Ornate Desk Key from wall safe' };
      return { verb: 'LOOK', text: 'Inspect empty wall safe behind painting' };
    case 'globe':
      return world.foundSecretWatch
        ? { verb: 'LOOK', text: 'Inspect opened Antique Brass Globe' }
        : { verb: 'INSPECT', text: 'Inspect Antique Brass Meridian Globe' };
    case 'desk_lamp':
      return { verb: 'TOGGLE', text: world.lampBright ? "Dim Brass Banker's Lamp" : "Brighten Brass Banker's Lamp" };
    case 'desk_drawer':
      if (!world.drawerUnlocked) return { verb: 'UNLOCK', text: 'Check locked Mahogany Desk Drawer' };
      if (!world.letterCollected) return { verb: 'TAKE LETTER', text: 'Take Crimson-Sealed Secret Letter!' };
      return { verb: 'READ', text: "Open Grandfather's Secret Letter" };
    default:
      return { verb: hotspot.defaultVerb, text: hotspot.label };
  }
}
