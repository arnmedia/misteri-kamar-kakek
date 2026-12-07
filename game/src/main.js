import { ITEMS, SCENE_HEIGHT, SCENE_WIDTH } from './config.js';
import {
  createGameState,
  dismissDialogue,
  getMysteryProgressLabel,
  selectHeldItem,
} from './state.js';
import { commandMoveOrInteract, stepCharacterMovement } from './characterController.js';
import { computeCursorFeedback } from './cursorFeedback.js';
import {
  renderInventoryIcon,
  renderSpeakerPortrait,
  renderStudyScene,
} from './paintedRoomRenderer.js';
import { finishMysteryEnding, openWaxSeal } from './puzzleChain.js';

const MAX_SLOTS = 5;

const canvas = document.getElementById('study-canvas');
const ctx = canvas.getContext('2d');
const clueBadge = document.getElementById('clue-badge');
const secretBadge = document.getElementById('secret-badge');
const btnHighlights = document.getElementById('btn-highlights');
const btnSound = document.getElementById('btn-sound');
const verbTag = document.getElementById('verb-tag');
const verbText = document.getElementById('verb-text');
const dialoguePanel = document.getElementById('dialogue-panel');
const portraitCanvas = document.getElementById('portrait-canvas');
const dialogueSpeaker = document.getElementById('dialogue-speaker');
const dialogueMood = document.getElementById('dialogue-mood');
const dialogueLine = document.getElementById('dialogue-line');
const btnDismissDialogue = document.getElementById('btn-dismiss-dialogue');
const inventoryStrip = document.getElementById('inventory-strip');
const heldIndicator = document.getElementById('held-indicator');
const letterOverlay = document.getElementById('letter-overlay');
const letterSealedView = document.getElementById('letter-sealed-view');
const letterOpenView = document.getElementById('letter-open-view');
const letterSecretNote = document.getElementById('letter-secret-note');
const btnBreakSeal = document.getElementById('btn-break-seal');
const btnFinishMystery = document.getElementById('btn-finish-mystery');
const endingOverlay = document.getElementById('ending-overlay');
const endingSummary = document.getElementById('ending-summary');
const endingStats = document.getElementById('ending-stats');
const endingEpilogue = document.getElementById('ending-epilogue');
const btnReplay = document.getElementById('btn-replay');

let state = createGameState();
let lastFrameMs = performance.now();
let lastInventorySignature = '';
let lastDialogueSignature = '';

function canvasCoordsFromEvent(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * SCENE_WIDTH,
    y: ((event.clientY - rect.top) / rect.height) * SCENE_HEIGHT,
  };
}

function syncHud() {
  clueBadge.textContent = getMysteryProgressLabel(state);
  secretBadge.textContent = `Secret: ${state.world.foundSecretWatch ? 1 : 0} / 1`;
  secretBadge.classList.toggle('found', state.world.foundSecretWatch);

  btnHighlights.textContent = `Hotspots: ${state.ui.showHighlights ? 'ON' : 'OFF'}`;
  btnSound.textContent = `Sound: ${state.ui.soundEnabled ? 'ON' : 'OFF'}`;

  const feedback = computeCursorFeedback(state);
  state.ui.hoverHotspotId = feedback.hotspotId;
  verbTag.textContent = feedback.verb;
  verbTag.classList.toggle('use-mode', feedback.useMode);
  verbText.textContent = feedback.text;
  canvas.style.cursor = feedback.cursorCss;

  const held = state.selectedItemId ? ITEMS[state.selectedItemId] : null;
  heldIndicator.textContent = held ? `Holding: ${held.name}` : 'Click item to hold';

  const dSig = `${state.dialogue.visible}|${state.dialogue.speaker}|${state.dialogue.mood}|${state.dialogue.text}`;
  if (dSig !== lastDialogueSignature) {
    lastDialogueSignature = dSig;
    dialoguePanel.classList.toggle('hidden', !state.dialogue.visible);
    if (state.dialogue.visible) {
      dialogueSpeaker.textContent = state.dialogue.speaker;
      dialogueMood.textContent = state.dialogue.mood;
      dialogueLine.textContent = state.dialogue.text;
      renderSpeakerPortrait(portraitCanvas, state.dialogue.speaker, state);
    }
  }

  const invSig = `${state.inventory.join(',')}|${state.selectedItemId ?? ''}`;
  if (invSig !== lastInventorySignature) {
    lastInventorySignature = invSig;
    renderInventoryStrip();
  }

  letterOverlay.classList.toggle('hidden', !state.ui.letterModalOpen);
  if (state.ui.letterModalOpen) {
    letterSealedView.classList.toggle('hidden', state.world.waxSealBroken);
    letterOpenView.classList.toggle('hidden', !state.world.waxSealBroken);
    letterSecretNote.textContent = state.world.foundSecretWatch
      ? "Secret Verified: You also recovered Grandfather's Silver Keepsake Watch from the brass meridian globe."
      : 'Optional Secret: The antique brass meridian globe still hides a small family keepsake.';
  }

  endingOverlay.classList.toggle('hidden', !state.ui.endingModalOpen);
  if (state.ui.endingModalOpen) {
    endingSummary.textContent =
      'Raka uncovered the hidden winding key under the batik rug, set the Grandfather Clock to 7:15, unlocked the Merapi wall safe, and unsealed Grandfather Ardi’s final orchard letter.';
    endingStats.innerHTML = `
      <div class="stat-box"><span class="stat-label">Mystery</span><span class="stat-value">Solved</span></div>
      <div class="stat-box"><span class="stat-label">Secret Found</span><span class="stat-value">${state.world.foundSecretWatch ? '1 / 1 Watch' : '0 / 1 Missed'}</span></div>
      <div class="stat-box"><span class="stat-label">Items Collected</span><span class="stat-value">${state.inventory.length} / 5</span></div>
    `;
    endingEpilogue.textContent = state.world.foundSecretWatch
      ? 'With both the Secret Letter and the Silver Keepsake Watch recovered, Pak Darmo smiles—every memory in Grandfather’s study is preserved.'
      : 'The orchard deed is safe, though Pak Darmo glances thoughtfully toward the antique brass meridian globe.';
  }
}

function renderInventoryStrip() {
  inventoryStrip.innerHTML = '';
  for (let i = 0; i < MAX_SLOTS; i += 1) {
    const itemId = state.inventory[i];
    if (!itemId) {
      const emptySlot = document.createElement('div');
      emptySlot.className = 'inv-slot empty';
      emptySlot.setAttribute('role', 'listitem');
      emptySlot.textContent = 'Empty Slot';
      inventoryStrip.appendChild(emptySlot);
      continue;
    }

    const item = ITEMS[itemId];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `inv-slot${state.selectedItemId === itemId ? ' selected' : ''}`;
    btn.setAttribute('role', 'listitem');
    btn.dataset.itemId = itemId;

    const iconCanvas = document.createElement('canvas');
    iconCanvas.className = 'inv-icon';
    iconCanvas.width = 40;
    iconCanvas.height = 40;
    renderInventoryIcon(iconCanvas, itemId);

    const meta = document.createElement('span');
    meta.className = 'inv-meta';

    const nameEl = document.createElement('span');
    nameEl.className = 'inv-name';
    nameEl.textContent = item.name;

    const hintEl = document.createElement('span');
    hintEl.className = 'inv-hint';
    hintEl.textContent = state.selectedItemId === itemId ? 'Held in hand (click to stow)' : item.shortHint;

    meta.append(nameEl, hintEl);
    btn.append(iconCanvas, meta);

    btn.addEventListener('click', () => {
      if (itemId === 'secret_letter') {
        state.ui.letterModalOpen = true;
        selectHeldItem(state, null);
      } else {
        selectHeldItem(state, itemId);
      }
      syncHud();
    });

    inventoryStrip.appendChild(btn);
  }
}

canvas.addEventListener('mousemove', (event) => {
  const pt = canvasCoordsFromEvent(event);
  state.ui.pointerX = pt.x;
  state.ui.pointerY = pt.y;
  syncHud();
});

canvas.addEventListener('click', (event) => {
  if (state.ui.letterModalOpen || state.ui.endingModalOpen) return;
  const pt = canvasCoordsFromEvent(event);
  state.ui.pointerX = pt.x;
  state.ui.pointerY = pt.y;
  state.world.clickCount += 1;
  commandMoveOrInteract(state, pt.x, pt.y);
  syncHud();
});

btnDismissDialogue.addEventListener('click', () => {
  dismissDialogue(state);
  syncHud();
});

btnHighlights.addEventListener('click', () => {
  state.ui.showHighlights = !state.ui.showHighlights;
  syncHud();
});

btnSound.addEventListener('click', () => {
  state.ui.soundEnabled = !state.ui.soundEnabled;
  syncHud();
});

btnBreakSeal.addEventListener('click', () => {
  openWaxSeal(state);
  syncHud();
});

btnFinishMystery.addEventListener('click', () => {
  finishMysteryEnding(state);
  syncHud();
});

btnReplay.addEventListener('click', () => {
  state = createGameState();
  lastInventorySignature = '';
  lastDialogueSignature = '';
  syncHud();
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'h' || event.key === 'H') {
    state.ui.showHighlights = !state.ui.showHighlights;
    syncHud();
  } else if (event.key === 'Escape') {
    if (state.selectedItemId) {
      selectHeldItem(state, null);
    } else if (state.dialogue.visible) {
      dismissDialogue(state);
    }
    syncHud();
  } else if (event.key >= '1' && event.key <= '5') {
    const idx = Number(event.key) - 1;
    const itemId = state.inventory[idx];
    if (itemId) {
      if (itemId === 'secret_letter') state.ui.letterModalOpen = true;
      else selectHeldItem(state, itemId);
      syncHud();
    }
  }
});

function animationLoop(nowMs) {
  const dt = Math.min(0.05, Math.max(0.001, (nowMs - lastFrameMs) / 1000));
  lastFrameMs = nowMs;
  state.sceneTime += dt;
  stepCharacterMovement(state, dt);
  renderStudyScene(ctx, state);
  syncHud();
  requestAnimationFrame(animationLoop);
}

syncHud();
requestAnimationFrame(animationLoop);
