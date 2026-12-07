import { CHARACTER_SPEED, FLOOR_BOUNDS, HOTSPOTS } from './config.js';
import { executeHotspotInteraction } from './puzzleChain.js';
import { playSound } from './soundEffects.js';

export function getHotspotAt(x, y) {
  for (let i = HOTSPOTS.length - 1; i >= 0; i -= 1) {
    const h = HOTSPOTS[i];
    const b = h.bounds;
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
      return h;
    }
  }
  return null;
}

export function clampFloorPoint(x, y) {
  return {
    x: Math.max(FLOOR_BOUNDS.minX, Math.min(FLOOR_BOUNDS.maxX, x)),
    y: Math.max(FLOOR_BOUNDS.minY, Math.min(FLOOR_BOUNDS.maxY, y)),
  };
}

export function commandMoveOrInteract(state, canvasX, canvasY) {
  const hotspot = getHotspotAt(canvasX, canvasY);
  const player = state.player;

  if (hotspot) {
    const dest = clampFloorPoint(hotspot.walkTo.x, hotspot.walkTo.y);
    const dx = dest.x - player.x;
    const dy = dest.y - player.y;
    const dist = Math.hypot(dx, dy);

    if (dist <= 44) {
      player.walking = false;
      player.facing = hotspot.facing;
      player.gestureTimer = 0.28;
      executeHotspotInteraction(state, hotspot.id);
      return;
    }

    player.targetX = dest.x;
    player.targetY = dest.y;
    player.walking = true;
    player.facing = dx >= 0 ? 1 : -1;
    player.pendingAction = {
      hotspotId: hotspot.id,
      facing: hotspot.facing,
    };
    playSound(state, 'step');
    return;
  }

  const floorPt = clampFloorPoint(canvasX, canvasY);
  const dx = floorPt.x - player.x;
  const dy = floorPt.y - player.y;
  if (Math.hypot(dx, dy) < 8) return;

  player.targetX = floorPt.x;
  player.targetY = floorPt.y;
  player.walking = true;
  player.facing = dx >= 0 ? 1 : -1;
  player.pendingAction = null;
  playSound(state, 'step');
}

export function stepCharacterMovement(state, dt) {
  const player = state.player;
  if (player.gestureTimer > 0) {
    player.gestureTimer = Math.max(0, player.gestureTimer - dt);
  }

  if (!player.walking) return;

  const dx = player.targetX - player.x;
  const dy = player.targetY - player.y;
  const dist = Math.hypot(dx, dy);
  const step = CHARACTER_SPEED * dt;

  if (dist <= step) {
    player.x = player.targetX;
    player.y = player.targetY;
    player.walking = false;
    player.stridePhase = 0;

    if (player.pendingAction) {
      const pending = player.pendingAction;
      player.pendingAction = null;
      player.facing = pending.facing;
      player.gestureTimer = 0.28;
      executeHotspotInteraction(state, pending.hotspotId);
    }
    return;
  }

  player.x += (dx / dist) * step;
  player.y += (dy / dist) * step;
  player.stridePhase += dt * 11;
}
