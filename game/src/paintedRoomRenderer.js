import { HOTSPOTS, PALETTE, SCENE_HEIGHT, SCENE_WIDTH } from './config.js';
import { getCaretakerPortraitMood } from './npcMemory.js';

export function renderStudyScene(ctx, state) {
  ctx.save();
  drawRoomArchitecture(ctx, state);
  drawMoonlitWindow(ctx, state);
  drawBatikRug(ctx, state);
  drawBookshelf(ctx, state);
  drawGrandfatherClock(ctx, state);
  drawMerapiPainting(ctx, state);
  drawBrassGlobe(ctx, state);
  drawMahoganyDesk(ctx, state);
  drawCaretakerDarmo(ctx, state);
  drawRakaCharacter(ctx, state);
  drawLightingAtmosphere(ctx, state);
  drawHotspotMarkers(ctx, state);
  ctx.restore();
}

function drawRoomArchitecture(ctx, state) {
  const wallGrad = ctx.createLinearGradient(0, 0, SCENE_WIDTH, 470);
  wallGrad.addColorStop(0, '#181c2c');
  wallGrad.addColorStop(0.36, '#2b201d');
  wallGrad.addColorStop(1, '#3d2820');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, SCENE_WIDTH, 470);

  // Subtle vertical wood paneling planks
  ctx.strokeStyle = 'rgba(18, 11, 9, 0.45)';
  ctx.lineWidth = 2;
  for (let x = 40; x < SCENE_WIDTH; x += 68) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 468);
    ctx.stroke();
  }

  // Ceiling timber beams
  ctx.fillStyle = '#1b110f';
  ctx.fillRect(0, 0, SCENE_WIDTH, 32);
  ctx.fillStyle = '#5c3c29';
  ctx.fillRect(0, 32, SCENE_WIDTH, 6);

  // Lower wainscoting wood trim
  ctx.fillStyle = PALETTE.wainscot;
  ctx.fillRect(0, 344, SCENE_WIDTH, 126);
  ctx.fillStyle = '#6c4732';
  ctx.fillRect(0, 342, SCENE_WIDTH, 7);
  ctx.strokeStyle = 'rgba(26, 15, 11, 0.6)';
  ctx.lineWidth = 2;
  for (let x = 24; x < SCENE_WIDTH; x += 124) {
    ctx.strokeRect(x, 360, 96, 92);
  }

  // Floor perspective planks
  const floorGrad = ctx.createLinearGradient(0, 468, 0, SCENE_HEIGHT);
  floorGrad.addColorStop(0, PALETTE.floorDark);
  floorGrad.addColorStop(0.45, PALETTE.floorLight);
  floorGrad.addColorStop(1, '#19100c');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, 468, SCENE_WIDTH, SCENE_HEIGHT - 468);

  ctx.strokeStyle = 'rgba(18, 10, 8, 0.55)';
  ctx.lineWidth = 2;
  for (let i = -8; i <= 14; i += 1) {
    const topX = 640 + i * 86;
    const botX = 640 + i * 144;
    ctx.beginPath();
    ctx.moveTo(topX, 468);
    ctx.lineTo(botX, SCENE_HEIGHT);
    ctx.stroke();
  }
  for (const y of [502, 548, 608]) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(SCENE_WIDTH, y);
    ctx.stroke();
  }

  // Soft warm ambient bounce when banker lamp is bright
  if (state.world.lampBright) {
    const glow = ctx.createRadialGradient(1048, 305, 16, 1048, 305, 340);
    glow.addColorStop(0, 'rgba(255, 206, 118, 0.22)');
    glow.addColorStop(1, 'rgba(255, 206, 118, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(680, 30, 600, 560);
  }
}

function drawMoonlitWindow(ctx, state) {
  const wx = 78;
  const wy = 92;
  const ww = 166;
  const wh = 264;

  // Window frame recess
  ctx.fillStyle = '#1b1414';
  ctx.beginPath();
  ctx.roundRect(wx - 12, wy - 12, ww + 24, wh + 24, [96, 96, 8, 8]);
  ctx.fill();

  // Night sky gradient inside arched window
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(wx, wy, ww, wh, [84, 84, 4, 4]);
  ctx.clip();

  const sky = ctx.createLinearGradient(wx, wy, wx, wy + wh);
  sky.addColorStop(0, '#0c162b');
  sky.addColorStop(0.6, '#1a2f52');
  sky.addColorStop(1, '#263f61');
  ctx.fillStyle = sky;
  ctx.fillRect(wx, wy, ww, wh);

  // Crescent moon & misty clouds
  ctx.fillStyle = '#dbe8ff';
  ctx.beginPath();
  ctx.arc(wx + 114, wy + 58, 19, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#142442';
  ctx.beginPath();
  ctx.arc(wx + 123, wy + 52, 16, 0, Math.PI * 2);
  ctx.fill();

  // Distant silhouettes of jasmine trees & Merapi ridge
  ctx.fillStyle = '#0d182b';
  ctx.beginPath();
  ctx.moveTo(wx, wy + wh);
  ctx.lineTo(wx, wy + 188);
  ctx.lineTo(wx + 56, wy + 162);
  ctx.lineTo(wx + 110, wy + 184);
  ctx.lineTo(wx + 166, wy + 150);
  ctx.lineTo(wx + ww, wy + wh);
  ctx.closePath();
  ctx.fill();

  // Deterministic falling rain streaks
  ctx.strokeStyle = 'rgba(182, 210, 255, 0.34)';
  ctx.lineWidth = 1.5;
  const t = state.sceneTime;
  for (let i = 0; i < 24; i += 1) {
    const rx = wx + ((i * 37 + Math.floor(t * 70)) % ww);
    const ry = wy + ((i * 53 + t * 240) % wh);
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 6, ry + 18);
    ctx.stroke();
  }
  ctx.restore();

  // Wooden window mullions
  ctx.strokeStyle = '#3e291f';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.roundRect(wx, wy, ww, wh, [84, 84, 4, 4]);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(wx + ww / 2, wy + 8);
  ctx.lineTo(wx + ww / 2, wy + wh);
  ctx.moveTo(wx, wy + 132);
  ctx.lineTo(wx + ww, wy + 132);
  ctx.moveTo(wx, wy + 200);
  ctx.lineTo(wx + ww, wy + 200);
  ctx.stroke();

  // Velvet curtain on left edge
  ctx.fillStyle = '#4f1e22';
  ctx.beginPath();
  ctx.moveTo(wx - 22, wy - 14);
  ctx.lineTo(wx + 24, wy - 14);
  ctx.quadraticCurveTo(wx + 8, wy + 130, wx + 22, wy + wh + 26);
  ctx.lineTo(wx - 22, wy + wh + 26);
  ctx.closePath();
  ctx.fill();
}

function drawBatikRug(ctx, state) {
  const { rugFoldedBack, tookWindingKey } = state.world;

  ctx.save();
  // Rug polygon in floor perspective, sitting clearly above the dialogue panel
  ctx.beginPath();
  ctx.moveTo(394, 468);
  ctx.lineTo(824, 468);
  ctx.lineTo(876, 540);
  if (rugFoldedBack) {
    ctx.lineTo(614, 540);
    ctx.lineTo(558, 496);
    ctx.lineTo(506, 540);
  }
  ctx.lineTo(344, 540);
  ctx.closePath();

  const rugGrad = ctx.createLinearGradient(344, 468, 876, 540);
  rugGrad.addColorStop(0, '#6a1f1e');
  rugGrad.addColorStop(0.5, PALETTE.batikRed);
  rugGrad.addColorStop(1, '#58191a');
  ctx.fillStyle = rugGrad;
  ctx.fill();

  ctx.strokeStyle = PALETTE.batikGold;
  ctx.lineWidth = 3;
  ctx.stroke();

  // Ornate batik diamond motifs
  ctx.strokeStyle = 'rgba(229, 179, 86, 0.5)';
  ctx.lineWidth = 2;
  for (const cx of [468, 608, 748]) {
    ctx.beginPath();
    ctx.moveTo(cx, 480);
    ctx.lineTo(cx + 42, 504);
    ctx.lineTo(cx, 528);
    ctx.lineTo(cx - 42, 504);
    ctx.closePath();
    ctx.stroke();
  }

  // Curled corner vs folded flap + hidden Clock Winding Key!
  if (!rugFoldedBack) {
    ctx.fillStyle = '#b47838';
    ctx.beginPath();
    ctx.moveTo(524, 524);
    ctx.quadraticCurveTo(560, 488, 594, 526);
    ctx.lineTo(548, 532);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#f7cf82';
    ctx.lineWidth = 2;
    ctx.stroke();
  } else {
    ctx.fillStyle = '#2d1c14';
    ctx.beginPath();
    ctx.ellipse(560, 504, 40, 14, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#9c5a2c';
    ctx.beginPath();
    ctx.moveTo(520, 514);
    ctx.lineTo(552, 478);
    ctx.lineTo(600, 490);
    ctx.lineTo(576, 516);
    ctx.closePath();
    ctx.fill();

    if (!tookWindingKey) {
      const pulse = 0.75 + 0.25 * Math.sin(state.sceneTime * 4);
      ctx.fillStyle = `rgba(255, 224, 130, ${pulse * 0.3})`;
      ctx.beginPath();
      ctx.arc(560, 504, 18, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#ffd978';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(548, 504, 7, 0, Math.PI * 2);
      ctx.moveTo(555, 504);
      ctx.lineTo(576, 504);
      ctx.moveTo(571, 504);
      ctx.lineTo(571, 511);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawBookshelf(ctx, state) {
  const bx = 432;
  const by = 126;
  const bw = 168;
  const bh = 320;

  ctx.fillStyle = '#331d15';
  ctx.fillRect(bx, by, bw, bh);
  ctx.strokeStyle = '#6f452d';
  ctx.lineWidth = 4;
  ctx.strokeRect(bx, by, bw, bh);

  // Crown molding
  ctx.fillStyle = '#563222';
  ctx.fillRect(bx - 8, by - 12, bw + 16, 16);

  // Four shelf compartments
  const shelfYs = [by + 74, by + 150, by + 234, by + 308];
  for (const sy of shelfYs) {
    ctx.fillStyle = '#21120c';
    ctx.fillRect(bx + 8, sy - 64, bw - 16, 60);
    ctx.fillStyle = '#5e3725';
    ctx.fillRect(bx + 4, sy - 4, bw - 8, 8);
  }

  // Painted books across shelves
  const bookColors = ['#8c2f2d', '#2b5867', '#b57f33', '#3b6447', '#6c3954', '#9e532b'];
  const rows = [
    { y: shelfYs[0] - 4, count: 7 },
    { y: shelfYs[1] - 4, count: 6 },
    { y: shelfYs[3] - 4, count: 6 },
  ];
  rows.forEach((row, rIdx) => {
    let curX = bx + 14;
    for (let i = 0; i < row.count; i += 1) {
      const w = 15 + ((i + rIdx) % 3) * 4;
      const h = 38 + ((i * 7 + rIdx * 5) % 14);
      ctx.fillStyle = bookColors[(i + rIdx * 2) % bookColors.length];
      ctx.fillRect(curX, row.y - h, w, h);
      ctx.fillStyle = 'rgba(242, 206, 130, 0.55)';
      ctx.fillRect(curX + 2, row.y - h + 7, w - 4, 3);
      curX += w + 3;
    }
  });

  // Third shelf: Open Almanac + Brass Magnifier
  const ay = shelfYs[2] - 4;
  ctx.fillStyle = '#efe0be';
  ctx.beginPath();
  ctx.moveTo(bx + 18, ay);
  ctx.lineTo(bx + 54, ay - 22);
  ctx.lineTo(bx + 92, ay);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#754c28';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#6c492c';
  ctx.fillRect(bx + 40, ay - 10, 26, 2);

  if (!state.world.tookMagnifier) {
    // Pickable Brass Magnifier resting on right side of shelf 3
    ctx.strokeStyle = '#f2c86b';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(bx + 128, ay - 20, 12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(175, 226, 248, 0.45)';
    ctx.fill();
    ctx.strokeStyle = '#8b512a';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(bx + 137, ay - 12);
    ctx.lineTo(bx + 150, ay - 2);
    ctx.stroke();
  }
}

function drawGrandfatherClock(ctx, state) {
  const cx = 636;
  const cy = 112;
  const cw = 116;
  const ch = 338;
  const wound = state.world.clockWound715;

  // Clock body & arched hood
  ctx.fillStyle = '#3f2117';
  ctx.beginPath();
  ctx.roundRect(cx + 8, cy, cw - 16, 98, [46, 46, 4, 4]);
  ctx.fill();
  ctx.fillStyle = '#4e291d';
  ctx.fillRect(cx + 14, cy + 96, cw - 28, ch - 134);
  ctx.fillStyle = '#341b13';
  ctx.fillRect(cx + 4, cy + ch - 42, cw - 8, 42);

  ctx.strokeStyle = '#7c4b31';
  ctx.lineWidth = 3;
  ctx.strokeRect(cx + 14, cy + 96, cw - 28, ch - 134);

  // Brass clock dial
  const dialX = cx + cw / 2;
  const dialY = cy + 54;
  ctx.fillStyle = '#f5e4be';
  ctx.beginPath();
  ctx.arc(dialX, dialY, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d39e46';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Hour ticks
  ctx.fillStyle = '#2d1c12';
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.beginPath();
    ctx.arc(dialX + Math.cos(a) * 24, dialY + Math.sin(a) * 24, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Hands: 12:00 stopped vs 7:15 wound
  ctx.strokeStyle = '#1b110c';
  ctx.lineCap = 'round';
  if (wound) {
    const hourAngle = ((7 + 15 / 60) / 12) * Math.PI * 2 - Math.PI / 2;
    const minAngle = (15 / 60) * Math.PI * 2 - Math.PI / 2;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(dialX, dialY);
    ctx.lineTo(dialX + Math.cos(hourAngle) * 16, dialY + Math.sin(hourAngle) * 16);
    ctx.stroke();
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(dialX, dialY);
    ctx.lineTo(dialX + Math.cos(minAngle) * 23, dialY + Math.sin(minAngle) * 23);
    ctx.stroke();
  } else {
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(dialX, dialY);
    ctx.lineTo(dialX, dialY - 21);
    ctx.stroke();
  }

  // Glass pendulum cabinet
  ctx.fillStyle = '#1b110d';
  ctx.fillRect(cx + 26, cy + 114, cw - 52, 168);
  ctx.strokeStyle = '#a4753a';
  ctx.lineWidth = 2;
  ctx.strokeRect(cx + 26, cy + 114, cw - 52, 168);

  const swing = wound ? Math.sin(state.sceneTime * 3.4) * 0.24 : 0;
  ctx.save();
  ctx.translate(dialX, cy + 122);
  ctx.rotate(swing);
  ctx.strokeStyle = '#d4a34a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 128);
  ctx.stroke();
  ctx.fillStyle = wound ? '#f5cf74' : '#967135';
  ctx.beginPath();
  ctx.arc(0, 134, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawMerapiPainting(ctx, state) {
  const px = 786;
  const py = 134;
  const pw = 168;
  const ph = 124;
  const { clockWound715, paintingSafeOpen, tookDeskKey } = state.world;

  // Recessed wall safe cavity behind frame
  ctx.fillStyle = '#141010';
  ctx.fillRect(px + 8, py + 8, pw - 16, ph - 16);
  ctx.strokeStyle = '#6c5a44';
  ctx.lineWidth = 3;
  ctx.strokeRect(px + 14, py + 14, pw - 28, ph - 28);

  if (paintingSafeOpen && !tookDeskKey) {
    // Ornate Desk Key hanging inside safe
    const pulse = 0.75 + 0.25 * Math.sin(state.sceneTime * 4.5);
    ctx.fillStyle = `rgba(255, 217, 114, ${pulse * 0.25})`;
    ctx.beginPath();
    ctx.arc(px + pw / 2, py + ph / 2, 26, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#ffd56c';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(px + pw / 2, py + 44, 10, 0, Math.PI * 2);
    ctx.moveTo(px + pw / 2, py + 54);
    ctx.lineTo(px + pw / 2, py + 88);
    ctx.moveTo(px + pw / 2, py + 76);
    ctx.lineTo(px + pw / 2 + 10, py + 76);
    ctx.moveTo(px + pw / 2, py + 85);
    ctx.lineTo(px + pw / 2 + 8, py + 85);
    ctx.stroke();
  }

  // Painted frame: level -> tilted ajar -> swung aside on left hinges
  ctx.save();
  if (paintingSafeOpen) {
    ctx.translate(px, py);
    ctx.scale(0.24, 1);
    ctx.translate(-px, -py);
  } else if (clockWound715) {
    ctx.translate(px + pw / 2, py + ph / 2);
    ctx.rotate(-0.08);
    ctx.translate(-(px + pw / 2), -(py + ph / 2));
  }

  ctx.fillStyle = '#8b5b2b';
  ctx.fillRect(px, py, pw, ph);
  ctx.strokeStyle = '#d9ac5e';
  ctx.lineWidth = 4;
  ctx.strokeRect(px + 3, py + 3, pw - 6, ph - 6);

  // Canvas art: Mount Merapi sunrise
  const artGrad = ctx.createLinearGradient(px, py + 12, px, py + ph - 12);
  artGrad.addColorStop(0, '#5a7399');
  artGrad.addColorStop(0.5, '#d4945e');
  artGrad.addColorStop(1, '#4b5f3d');
  ctx.fillStyle = artGrad;
  ctx.fillRect(px + 12, py + 12, pw - 24, ph - 24);

  // Mountain volcano silhouette
  ctx.fillStyle = '#384152';
  ctx.beginPath();
  ctx.moveTo(px + 18, py + 94);
  ctx.lineTo(px + 78, py + 34);
  ctx.lineTo(px + 94, py + 38);
  ctx.lineTo(px + 150, py + 94);
  ctx.closePath();
  ctx.fill();

  // Sun disk & river curve
  ctx.fillStyle = '#f8d27d';
  ctx.beginPath();
  ctx.arc(px + 126, py + 42, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#6da0bf';
  ctx.beginPath();
  ctx.moveTo(px + 76, py + 94);
  ctx.quadraticCurveTo(px + 98, py + 102, px + 60, py + 112);
  ctx.lineTo(px + 92, py + 112);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawBrassGlobe(ctx, state) {
  const gx = 848;
  const gy = 362;
  const open = state.world.globeSecretOpen;

  // Turned pedestal stand
  ctx.fillStyle = '#4a261b';
  ctx.fillRect(gx - 8, gy + 40, 16, 46);
  ctx.beginPath();
  ctx.ellipse(gx, gy + 92, 34, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // Brass meridian ring
  ctx.strokeStyle = '#d3a149';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(gx, gy, 42, -Math.PI * 0.65, Math.PI * 0.65);
  ctx.stroke();

  // Globe sphere (shifts open when secret compartment unlocked)
  if (open) {
    ctx.fillStyle = '#b98f54';
    ctx.beginPath();
    ctx.arc(gx, gy - 8, 34, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#312119';
    ctx.beginPath();
    ctx.ellipse(gx, gy + 2, 32, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#9b7440';
    ctx.beginPath();
    ctx.arc(gx, gy + 8, 34, 0, Math.PI);
    ctx.fill();
    if (!state.world.foundSecretWatch) {
      ctx.fillStyle = '#e7edf5';
      ctx.beginPath();
      ctx.arc(gx, gy + 2, 9, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    const globeGrad = ctx.createRadialGradient(gx - 12, gy - 14, 6, gx, gy, 36);
    globeGrad.addColorStop(0, '#ead099');
    globeGrad.addColorStop(0.55, '#b6894d');
    globeGrad.addColorStop(1, '#5b3f20');
    ctx.fillStyle = globeGrad;
    ctx.beginPath();
    ctx.arc(gx, gy, 35, 0, Math.PI * 2);
    ctx.fill();

    // Subtle engraved continents & star catch glint
    ctx.fillStyle = 'rgba(84, 58, 28, 0.45)';
    ctx.beginPath();
    ctx.ellipse(gx - 10, gy - 6, 12, 8, 0.3, 0, Math.PI * 2);
    ctx.ellipse(gx + 11, gy + 7, 10, 13, -0.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 224, 150, 0.65)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(gx - 34, gy);
    ctx.lineTo(gx + 34, gy);
    ctx.stroke();
  }
}

function drawMahoganyDesk(ctx, state) {
  const dx = 948;
  const dy = 342;
  const dw = 242;
  const dh = 166;
  const { lampBright, drawerUnlocked, letterCollected } = state.world;

  // Desk legs & body
  ctx.fillStyle = '#381913';
  ctx.fillRect(dx + 16, dy + 22, 22, dh - 22);
  ctx.fillRect(dx + dw - 38, dy + 22, 22, dh - 22);
  ctx.fillStyle = PALETTE.mahogany;
  ctx.fillRect(dx + 22, dy + 16, dw - 44, 120);

  // Tabletop & green leather blotter
  ctx.fillStyle = PALETTE.mahoganyLight;
  ctx.fillRect(dx, dy, dw, 22);
  ctx.strokeStyle = '#a86545';
  ctx.lineWidth = 2;
  ctx.strokeRect(dx, dy, dw, 22);

  ctx.fillStyle = '#244736';
  ctx.fillRect(dx + 32, dy + 3, 120, 12);

  // Inkwell & white quill
  ctx.fillStyle = '#1b1d26';
  ctx.fillRect(dx + 162, dy - 10, 14, 12);
  ctx.strokeStyle = '#f5ecd9';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(dx + 169, dy - 6);
  ctx.quadraticCurveTo(dx + 186, dy - 26, dx + 194, dy - 38);
  ctx.stroke();

  // Brass Banker's Lamp
  const lx = 1054;
  const ly = dy;
  ctx.fillStyle = '#c89643';
  ctx.fillRect(lx - 18, ly - 8, 36, 8);
  ctx.fillRect(lx - 4, ly - 58, 8, 52);
  ctx.fillStyle = lampBright ? '#4aa372' : '#2f724f';
  ctx.beginPath();
  ctx.moveTo(lx - 34, ly - 56);
  ctx.lineTo(lx + 34, ly - 56);
  ctx.lineTo(lx + 24, ly - 82);
  ctx.lineTo(lx - 24, ly - 82);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#f2c86b';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Mahogany drawer (closed vs visibly pulled open with crimson-sealed letter!)
  const drX = dx + 42;
  const drY = dy + 38;
  const drW = 148;
  const drH = 52;

  if (!drawerUnlocked) {
    ctx.fillStyle = '#4b2219';
    ctx.fillRect(drX, drY, drW, drH);
    ctx.strokeStyle = '#8b4d37';
    ctx.lineWidth = 2;
    ctx.strokeRect(drX, drY, drW, drH);
    // Brass keyhole escutcheon
    ctx.fillStyle = '#e5b863';
    ctx.beginPath();
    ctx.arc(drX + drW / 2, drY + drH / 2, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1d0d0a';
    ctx.fillRect(drX + drW / 2 - 1.5, drY + drH / 2 - 2, 3, 6);
  } else {
    // Open drawer recessed interior
    ctx.fillStyle = '#200f0b';
    ctx.fillRect(drX, drY, drW, drH);
    // Slid-out drawer box
    ctx.fillStyle = '#5c2c20';
    ctx.fillRect(drX - 18, drY + 14, drW, drH);
    ctx.strokeStyle = '#a46146';
    ctx.lineWidth = 2;
    ctx.strokeRect(drX - 18, drY + 14, drW, drH);

    if (!letterCollected) {
      // Ivory letter + crimson wax seal visibly waiting inside!
      ctx.fillStyle = '#f5e7c8';
      ctx.fillRect(drX + 18, drY + 20, 74, 34);
      ctx.fillStyle = '#a82c2b';
      ctx.beginPath();
      ctx.arc(drX + 55, drY + 37, 8, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawCaretakerDarmo(ctx, state) {
  const cx = 312;
  const cy = 418;
  const bob = Math.sin(state.sceneTime * 1.8) * 1.5;

  // Plush wingback armchair
  ctx.fillStyle = '#472821';
  ctx.beginPath();
  ctx.roundRect(cx - 58, cy - 92, 116, 134, [24, 24, 8, 8]);
  ctx.fill();
  ctx.fillStyle = '#62362b';
  ctx.fillRect(cx - 46, cy - 76, 92, 92);

  // Pak Darmo seated silhouette: woven sarong + vest + peci cap
  ctx.fillStyle = '#332825';
  ctx.fillRect(cx - 28, cy + 4, 56, 48);
  ctx.fillStyle = PALETTE.darmoShirt;
  ctx.beginPath();
  ctx.roundRect(cx - 26, cy - 52 + bob, 52, 60, 12);
  ctx.fill();
  ctx.fillStyle = PALETTE.darmoVest;
  ctx.fillRect(cx - 24, cy - 52 + bob, 18, 56);
  ctx.fillRect(cx + 6, cy - 52 + bob, 18, 56);

  // Head & warm rim light
  ctx.fillStyle = '#c89b74';
  ctx.beginPath();
  ctx.arc(cx, cy - 72 + bob, 20, 0, Math.PI * 2);
  ctx.fill();

  // Peci cap
  ctx.fillStyle = '#18181f';
  ctx.beginPath();
  ctx.roundRect(cx - 19, cy - 96 + bob, 38, 18, [8, 8, 2, 2]);
  ctx.fill();

  // Gentle eyes & silver moustache
  ctx.fillStyle = '#211612';
  ctx.fillRect(cx - 7, cy - 74 + bob, 4, 3);
  ctx.fillRect(cx + 5, cy - 74 + bob, 4, 3);
  ctx.fillStyle = '#e5ded2';
  ctx.fillRect(cx - 9, cy - 64 + bob, 18, 4);

  // Steaming teacup on small side table
  ctx.fillStyle = '#4e2e20';
  ctx.fillRect(cx - 84, cy + 16, 36, 52);
  ctx.fillStyle = '#efe5d1';
  ctx.fillRect(cx - 74, cy + 4, 16, 12);
  ctx.strokeStyle = 'rgba(230, 238, 250, 0.4)';
  ctx.lineWidth = 2;
  const steamShift = Math.sin(state.sceneTime * 2.5) * 3;
  ctx.beginPath();
  ctx.moveTo(cx - 66, cy + 2);
  ctx.quadraticCurveTo(cx - 68 + steamShift, cy - 10, cx - 64, cy - 22);
  ctx.stroke();

  // Armchair armrests in front
  ctx.fillStyle = '#5a3228';
  ctx.fillRect(cx - 62, cy - 10, 20, 48);
  ctx.fillRect(cx + 42, cy - 10, 20, 48);
}

function drawRakaCharacter(ctx, state) {
  const { x, y, facing, walking, stridePhase, gestureTimer } = state.player;
  const stride = walking ? Math.sin(stridePhase) * 10 : 0;
  const bob = walking ? Math.abs(Math.cos(stridePhase)) * 4 : Math.sin(state.sceneTime * 2.2) * 1.2;

  ctx.save();
  ctx.translate(x, y);

  // Floor contact shadow
  ctx.fillStyle = 'rgba(8, 5, 4, 0.45)';
  ctx.beginPath();
  ctx.ellipse(0, 6, 26, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.scale(facing, 1);

  // Legs
  ctx.strokeStyle = '#1f232e';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-7, -36 - bob);
  ctx.lineTo(-9 - stride, 2);
  ctx.moveTo(7, -36 - bob);
  ctx.lineTo(9 + stride, 2);
  ctx.stroke();

  // Explorer coat & satchel strap
  ctx.fillStyle = PALETTE.rakaCoat;
  ctx.beginPath();
  ctx.roundRect(-20, -96 - bob, 40, 64, 10);
  ctx.fill();
  ctx.strokeStyle = '#5c3318';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Crossbody leather satchel
  ctx.strokeStyle = '#4c2614';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-14, -92 - bob);
  ctx.lineTo(14, -48 - bob);
  ctx.stroke();
  ctx.fillStyle = '#6f391d';
  ctx.fillRect(-24, -56 - bob, 16, 18);

  // Crimson scarf
  ctx.fillStyle = PALETTE.rakaScarf;
  ctx.beginPath();
  ctx.roundRect(-16, -104 - bob, 32, 13, 6);
  ctx.fill();

  // Head & expressive hair silhouette
  ctx.fillStyle = '#d8aa82';
  ctx.beginPath();
  ctx.arc(0, -122 - bob, 18, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#201816';
  ctx.beginPath();
  ctx.arc(-2, -126 - bob, 19, Math.PI * 0.9, Math.PI * 2.08);
  ctx.lineTo(14, -122 - bob);
  ctx.closePath();
  ctx.fill();

  // Eyes facing forward
  ctx.fillStyle = '#191311';
  ctx.fillRect(7, -124 - bob, 3.5, 4);

  // Reach arm gesture when interacting
  ctx.strokeStyle = PALETTE.rakaCoat;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(12, -88 - bob);
  if (gestureTimer > 0) {
    ctx.lineTo(34, -84 - bob);
  } else {
    ctx.lineTo(18 + stride * 0.4, -56 - bob);
  }
  ctx.stroke();

  ctx.restore();
}

function drawLightingAtmosphere(ctx, state) {
  // Cool moonlight beam from window
  const moonCone = ctx.createLinearGradient(150, 140, 440, 560);
  moonCone.addColorStop(0, 'rgba(130, 174, 240, 0.16)');
  moonCone.addColorStop(1, 'rgba(130, 174, 240, 0)');
  ctx.fillStyle = moonCone;
  ctx.beginPath();
  ctx.moveTo(100, 180);
  ctx.lineTo(240, 180);
  ctx.lineTo(480, 620);
  ctx.lineTo(140, 620);
  ctx.closePath();
  ctx.fill();

  // Warm banker's lamp cone over desk (primary focal point)
  const lampStrength = state.world.lampBright ? 0.38 : 0.24;
  const lampCone = ctx.createRadialGradient(1054, 285, 14, 1044, 385, 260);
  lampCone.addColorStop(0, `rgba(255, 214, 130, ${lampStrength})`);
  lampCone.addColorStop(1, 'rgba(255, 200, 95, 0)');
  ctx.fillStyle = lampCone;
  ctx.beginPath();
  ctx.arc(1044, 385, 260, 0, Math.PI * 2);
  ctx.fill();

  // Subtle floating dust motes catching lamp light
  ctx.fillStyle = 'rgba(255, 226, 162, 0.36)';
  for (let i = 0; i < 12; i += 1) {
    const mx = 860 + ((i * 59 + Math.sin(state.sceneTime * 0.7 + i) * 24) % 320);
    const my = 180 + ((i * 43 + state.sceneTime * 12) % 240);
    ctx.beginPath();
    ctx.arc(mx, my, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawHotspotMarkers(ctx, state) {
  const hoverId = state.ui.hoverHotspotId;
  const showAll = state.ui.showHighlights;
  const pulse = 0.65 + 0.35 * Math.sin(state.sceneTime * 3.5);

  for (const h of HOTSPOTS) {
    const isHovered = h.id === hoverId;
    if (!showAll && !isHovered) continue;

    if (isHovered) {
      ctx.save();
      ctx.strokeStyle = state.selectedItemId ? '#76e8aa' : '#ffd87e';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([7, 5]);
      ctx.strokeRect(h.bounds.x, h.bounds.y, h.bounds.w, h.bounds.h);
      ctx.restore();
    }

    const mx = h.marker.x;
    const my = h.marker.y;
    const radius = isHovered ? 9 : 6.5;

    ctx.save();
    ctx.translate(mx, my);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = isHovered
      ? 'rgba(118, 232, 170, 0.95)'
      : `rgba(246, 202, 114, ${0.72 * pulse + 0.18})`;
    ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
    ctx.strokeStyle = '#26170c';
    ctx.lineWidth = 2;
    ctx.strokeRect(-radius, -radius, radius * 2, radius * 2);
    ctx.restore();
  }
}

export function renderSpeakerPortrait(canvas, speaker, state) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#221714';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (speaker === 'Pak Darmo') {
    const mood = getCaretakerPortraitMood(state);
    ctx.fillStyle = '#c89b74';
    ctx.beginPath();
    ctx.arc(38, 42, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#18181f';
    ctx.beginPath();
    ctx.roundRect(19, 14, 38, 17, [8, 8, 2, 2]);
    ctx.fill();
    ctx.fillStyle = '#221612';
    ctx.fillRect(29, 39, 4, 4);
    ctx.fillRect(43, 39, 4, 4);
    ctx.fillStyle = '#e5ded2';
    ctx.fillRect(28, 49, 20, 4);
    if (mood === 'Proud' || mood === 'Amazed') {
      ctx.strokeStyle = '#6c3823';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(38, 52, 7, 0.15, Math.PI - 0.15);
      ctx.stroke();
    }
    return;
  }

  // Raka portrait
  ctx.fillStyle = PALETTE.rakaScarf;
  ctx.fillRect(16, 56, 44, 20);
  ctx.fillStyle = '#d8aa82';
  ctx.beginPath();
  ctx.arc(38, 40, 19, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#201816';
  ctx.beginPath();
  ctx.arc(36, 35, 20, Math.PI * 0.9, Math.PI * 2.1);
  ctx.fill();
  ctx.fillStyle = '#1b1411';
  ctx.fillRect(30, 39, 4, 4);
  ctx.fillRect(43, 39, 4, 4);
}

export function renderInventoryIcon(canvas, itemId) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  if (itemId === 'magnifier') {
    ctx.strokeStyle = '#f3cb6e';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(17, 16, 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(165, 224, 248, 0.45)';
    ctx.fill();
    ctx.strokeStyle = '#8b4d26';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(24, 23);
    ctx.lineTo(35, 34);
    ctx.stroke();
  } else if (itemId === 'winding_key') {
    ctx.strokeStyle = '#f5cc6c';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(12, 16, 7, 0, Math.PI * 2);
    ctx.moveTo(19, 16);
    ctx.lineTo(34, 16);
    ctx.moveTo(31, 16);
    ctx.lineTo(31, 26);
    ctx.stroke();
  } else if (itemId === 'desk_key') {
    ctx.strokeStyle = '#ffd76d';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(12, 20, 7, 0, Math.PI * 2);
    ctx.moveTo(18, 20);
    ctx.lineTo(35, 20);
    ctx.moveTo(28, 20);
    ctx.lineTo(28, 27);
    ctx.moveTo(33, 20);
    ctx.lineTo(33, 27);
    ctx.stroke();
  } else if (itemId === 'pocket_watch') {
    ctx.fillStyle = '#dce6f2';
    ctx.beginPath();
    ctx.arc(20, 22, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#97a7ba';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.strokeStyle = '#202632';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(20, 22);
    ctx.lineTo(20, 14);
    ctx.moveTo(20, 22);
    ctx.lineTo(26, 22);
    ctx.stroke();
  } else if (itemId === 'secret_letter') {
    ctx.fillStyle = '#f3e3bf';
    ctx.fillRect(6, 10, 28, 20);
    ctx.strokeStyle = '#9f7644';
    ctx.lineWidth = 2;
    ctx.strokeRect(6, 10, 28, 20);
    ctx.fillStyle = '#b12e2e';
    ctx.beginPath();
    ctx.arc(20, 20, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
