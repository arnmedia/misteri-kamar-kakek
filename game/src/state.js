export function createGameState() {
  return {
    sceneTime: 0,
    player: {
      x: 446,
      y: 514,
      targetX: 446,
      targetY: 514,
      facing: 1,
      walking: false,
      stridePhase: 0,
      gestureTimer: 0,
      pendingAction: null,
    },
    world: {
      lampBright: false,
      readAlmanac: false,
      tookMagnifier: false,
      rugFoldedBack: false,
      tookWindingKey: false,
      clockWound715: false,
      paintingSafeOpen: false,
      tookDeskKey: false,
      globeSecretOpen: false,
      foundSecretWatch: false,
      examinedLockedDrawer: false,
      drawerUnlocked: false,
      letterCollected: false,
      waxSealBroken: false,
      endingReached: false,
      caretakerTalkCount: 0,
      clickCount: 0,
    },
    inventory: [],
    selectedItemId: null,
    dialogue: {
      visible: true,
      speaker: 'Raka',
      mood: 'Arrival',
      text: "Grandfather Ardi left his study locked before the storm. Let's search for the hidden key and read his desk letter.",
    },
    ui: {
      showHighlights: true,
      soundEnabled: true,
      hoverHotspotId: null,
      pointerX: 640,
      pointerY: 360,
      letterModalOpen: false,
      endingModalOpen: false,
    },
  };
}

export function hasItem(state, itemId) {
  return state.inventory.includes(itemId);
}

export function addItemToInventory(state, itemId) {
  if (!state.inventory.includes(itemId)) {
    state.inventory.push(itemId);
  }
}

export function selectHeldItem(state, itemId) {
  if (itemId === null || !state.inventory.includes(itemId)) {
    state.selectedItemId = null;
    return;
  }
  state.selectedItemId = state.selectedItemId === itemId ? null : itemId;
}

export function showDialogue(state, speaker, mood, text) {
  state.dialogue = {
    visible: true,
    speaker,
    mood,
    text,
  };
}

export function dismissDialogue(state) {
  state.dialogue.visible = false;
}

export function getMysteryProgressLabel(state) {
  const { world } = state;
  if (world.endingReached) return 'Mystery: Solved';
  if (world.letterCollected) return 'Mystery: Unseal Letter';
  if (world.drawerUnlocked) return 'Mystery: Take Letter';
  if (world.tookDeskKey) return 'Mystery: Unlock Desk';
  if (world.clockWound715) return 'Mystery: Check Painting';
  if (world.tookWindingKey) return 'Mystery: Wind Clock';
  return 'Mystery: Find Hidden Key';
}
