import { addItemToInventory, selectHeldItem, showDialogue } from './state.js';
import { buildCaretakerResponse, getCaretakerPortraitMood } from './npcMemory.js';
import { playSound } from './soundEffects.js';

export function executeHotspotInteraction(state, hotspotId) {
  const held = state.selectedItemId;
  if (held) {
    return combineItemWithHotspot(state, held, hotspotId);
  }
  return performDefaultHotspotAction(state, hotspotId);
}

function combineItemWithHotspot(state, itemId, hotspotId) {
  const { world } = state;

  if (hotspotId === 'clock' && itemId === 'winding_key') {
    if (world.clockWound715) {
      showDialogue(state, 'Raka', 'Observing', 'The Grandfather Clock is already wound and chiming steadily at 7:15.');
      selectHeldItem(state, null);
      return;
    }
    world.clockWound715 = true;
    selectHeldItem(state, null);
    playSound(state, 'clock');
    showDialogue(
      state,
      'Raka',
      'Discovery',
      'The brass winding key turns smoothly! Hands sweep to 7:15—a hidden wire clicks, and the Mount Merapi painting tilts slightly ajar!'
    );
    return;
  }

  if (hotspotId === 'globe' && itemId === 'magnifier') {
    if (!world.foundSecretWatch) {
      world.globeSecretOpen = true;
      world.foundSecretWatch = true;
      addItemToInventory(state, 'pocket_watch');
      selectHeldItem(state, null);
      playSound(state, 'secret');
      showDialogue(
        state,
        'Raka',
        'Secret Found!',
        "Through the Brass Magnifier I spotted a star-shaped catch on the meridian! The globe splits open, revealing Grandfather's Silver Keepsake Watch!"
      );
      return;
    }
    showDialogue(state, 'Raka', 'Observing', "The secret meridian compartment inside the brass globe is already open.");
    selectHeldItem(state, null);
    return;
  }

  if (hotspotId === 'painting' && itemId === 'magnifier') {
    playSound(state, 'inspect');
    if (world.clockWound715) {
      showDialogue(state, 'Raka', 'Clue', 'With the magnifier I see brass hinges on the tilted frame—click the painting directly to swing open the wall safe!');
    } else {
      showDialogue(state, 'Raka', 'Clue', 'Under the magnifier, a stone milestone in the painting clearly reads "07:15" beside a tiny keyhole wire.');
    }
    selectHeldItem(state, null);
    return;
  }

  if (hotspotId === 'desk_drawer' && itemId === 'desk_key') {
    if (!world.drawerUnlocked) {
      world.drawerUnlocked = true;
      selectHeldItem(state, null);
      playSound(state, 'unlock');
      showDialogue(
        state,
        'Raka',
        'Breakthrough',
        'The Ornate Desk Key clicks cleanly! The mahogany drawer slides open, revealing a crimson-sealed letter inside. Click the open drawer to take it!'
      );
      return;
    }
    showDialogue(state, 'Raka', 'Observing', 'The mahogany drawer is already unlocked.');
    selectHeldItem(state, null);
    return;
  }

  if (hotspotId === 'desk_drawer' && itemId === 'winding_key') {
    playSound(state, 'locked');
    showDialogue(state, 'Raka', 'Observing', 'This chunky crank is for clockwork gears, not the fine filigree keyhole on the mahogany desk drawer.');
    return;
  }

  if (hotspotId === 'caretaker') {
    playSound(state, 'talk');
    if (itemId === 'pocket_watch') {
      showDialogue(
        state,
        'Pak Darmo',
        'Amazed',
        "Grandfather's Silver Keepsake Watch! He wore that every harvest morning. Now unlock his desk drawer to read the orchard letter."
      );
      selectHeldItem(state, null);
      return;
    }
    if (itemId === 'desk_key') {
      showDialogue(
        state,
        'Pak Darmo',
        'Relieved',
        'That ornate key fits the right-hand mahogany desk drawer! Click the drawer while holding it to unlock the letter.'
      );
      return;
    }
    if (itemId === 'winding_key') {
      showDialogue(
        state,
        'Pak Darmo',
        'Helpful',
        'Use that brass winding key on the tall Grandfather Clock, Raka. Set it to the hour written in his almanac!'
      );
      return;
    }
  }

  playSound(state, 'inspect');
  showDialogue(state, 'Raka', 'Observing', 'That item does not fit there—each mechanism in this room matches a clear story clue.');
}

function performDefaultHotspotAction(state, hotspotId) {
  const { world } = state;

  switch (hotspotId) {
    case 'caretaker': {
      playSound(state, 'talk');
      const reply = buildCaretakerResponse(state);
      showDialogue(state, reply.speaker, reply.mood || getCaretakerPortraitMood(state), reply.text);
      return;
    }

    case 'bookshelf': {
      if (!world.tookMagnifier) {
        world.tookMagnifier = true;
        world.readAlmanac = true;
        addItemToInventory(state, 'magnifier');
        playSound(state, 'pickup');
        showDialogue(
          state,
          'Raka',
          'Discovery',
          'I picked up a Brass Magnifier from the shelf! Inside the open almanac, Grandfather wrote: "When seven-fifteen stills the rain, look behind the painted mountain."'
        );
        return;
      }
      world.readAlmanac = true;
      playSound(state, 'inspect');
      showDialogue(
        state,
        'Raka',
        'Clue',
        'The open teak-shelf almanac repeats the verse: "When seven-fifteen stills the rain, look behind the painted mountain."'
      );
      return;
    }

    case 'rug_corner': {
      if (!world.rugFoldedBack) {
        world.rugFoldedBack = true;
        playSound(state, 'rustle');
        showDialogue(
          state,
          'Raka',
          'Hidden Object!',
          'I folded back the curled batik rug corner—glinting beneath the weave lies a hidden Clock Winding Key! Click it again to pick it up.'
        );
        return;
      }
      if (!world.tookWindingKey) {
        world.tookWindingKey = true;
        addItemToInventory(state, 'winding_key');
        playSound(state, 'pickup');
        showDialogue(
          state,
          'Raka',
          'Acquired',
          'Picked up the hidden Clock Winding Key! Now I can select it in my satchel and wind the tall Grandfather Clock.'
        );
        return;
      }
      playSound(state, 'inspect');
      showDialogue(state, 'Raka', 'Observing', 'Only smooth floorboards rest beneath the folded batik rug corner now.');
      return;
    }

    case 'clock': {
      if (world.clockWound715) {
        playSound(state, 'clock');
        showDialogue(
          state,
          'Raka',
          'Observing',
          'The Grandfather Clock ticks gently at 7:15. Its brass pendulum unlocked the latch behind the Merapi painting.'
        );
        return;
      }
      playSound(state, 'inspect');
      showDialogue(
        state,
        'Raka',
        'Locked',
        'The Grandfather Clock stopped at 12:00 and its keyhole is empty. I need a Clock Winding Key to set it to 7:15.'
      );
      return;
    }

    case 'painting': {
      if (!world.clockWound715) {
        playSound(state, 'inspect');
        showDialogue(
          state,
          'Raka',
          'Clue',
          'An oil painting of Mount Merapi at dawn. A tiny milestone near the river reads "7:15", and the wooden frame seems bolted from inside the wall.'
        );
        return;
      }
      if (!world.paintingSafeOpen) {
        world.paintingSafeOpen = true;
        playSound(state, 'hinge');
        showDialogue(
          state,
          'Raka',
          'Wall Safe!',
          'The unlatched Merapi frame swings open on brass hinges! Inside the recessed wall niche sits the Ornate Desk Key—click once more to take it.'
        );
        return;
      }
      if (!world.tookDeskKey) {
        world.tookDeskKey = true;
        addItemToInventory(state, 'desk_key');
        playSound(state, 'pickup');
        showDialogue(
          state,
          'Raka',
          'Key Found!',
          'Took the Ornate Desk Key from the wall safe! Now select it in the satchel and unlock Grandfather’s mahogany desk drawer.'
        );
        return;
      }
      playSound(state, 'inspect');
      showDialogue(state, 'Raka', 'Observing', 'The recessed safe behind the Merapi painting is empty now.');
      return;
    }

    case 'globe': {
      if (world.foundSecretWatch) {
        playSound(state, 'inspect');
        showDialogue(state, 'Raka', 'Secret Found', "Grandfather's antique brass globe rests with its hidden meridian compartment open.");
        return;
      }
      if (!world.globeSecretOpen && !state.inventory.includes('magnifier')) {
        playSound(state, 'inspect');
        showDialogue(
          state,
          'Raka',
          'Curious',
          'A heavy brass meridian globe. One hairline seam near the equator looks suspiciously fine—perhaps the Brass Magnifier could reveal a hidden catch.'
        );
        return;
      }
      world.globeSecretOpen = true;
      world.foundSecretWatch = true;
      addItemToInventory(state, 'pocket_watch');
      playSound(state, 'secret');
      showDialogue(
        state,
        'Raka',
        'Secret Found!',
        "Inspecting closely reveals a tiny star-shaped brass latch! The globe parts open, hiding Grandfather's Silver Keepsake Watch inside!"
      );
      return;
    }

    case 'desk_lamp': {
      world.lampBright = !world.lampBright;
      playSound(state, 'click');
      showDialogue(
        state,
        'Raka',
        'Atmosphere',
        world.lampBright
          ? "I turned up the brass banker's lamp. Warm amber light illuminates a faint '7:15' scribbled in pencil on Grandfather's blotter."
          : "I dimmed the banker's lamp back to a cozy evening glow."
      );
      return;
    }

    case 'desk_drawer': {
      if (!world.drawerUnlocked) {
        world.examinedLockedDrawer = true;
        playSound(state, 'locked');
        showDialogue(
          state,
          'Raka',
          'Locked',
          "The mahogany desk drawer rattles tightly shut. Its brass keyhole needs Grandfather's Ornate Desk Key."
        );
        return;
      }
      if (!world.letterCollected) {
        world.letterCollected = true;
        addItemToInventory(state, 'secret_letter');
        playSound(state, 'pickup');
        state.ui.letterModalOpen = true;
        showDialogue(
          state,
          'Raka',
          'Secret Letter!',
          'I lifted the crimson-sealed Secret Letter from the drawer! Break the wax seal to read Grandfather Ardi’s final message.'
        );
        return;
      }
      state.ui.letterModalOpen = true;
      playSound(state, 'inspect');
      showDialogue(state, 'Raka', 'Observing', "Opening Grandfather Ardi's Secret Letter again.");
      return;
    }
  }
}

export function openWaxSeal(state) {
  state.world.waxSealBroken = true;
  playSound(state, 'seal');
}

export function finishMysteryEnding(state) {
  state.world.endingReached = true;
  state.ui.letterModalOpen = false;
  state.ui.endingModalOpen = true;
  playSound(state, 'ending');
  showDialogue(
    state,
    'Pak Darmo',
    'Proud',
    'The orchard deed is safe in your hands, Raka. Grandfather Ardi would be proud of you tonight.'
  );
}
