/**
 * Toxic Zone - Game World
 * Defines arena layout: floor grid, walls, safe zones, and level exit.
 */

export function createWorld(width, height, level = 1) {
  if (level === 5) {
    return {
      width,
      height,
      walls: [
        { x: 150, y: 0, width: 28, height: 210 },
        { x: 150, y: 310, width: 28, height: 230 },
        { x: 330, y: 110, width: 28, height: 320 },
        { x: 520, y: 0, width: 28, height: 190 },
        { x: 520, y: 350, width: 28, height: 190 },
        { x: 710, y: 100, width: 28, height: 340 },
      ],
      obstacles: [
        { x: 235, y: 120, width: 40, height: 40 },
        { x: 235, y: 380, width: 40, height: 40 },
        { x: 605, y: 245, width: 44, height: 44 },
      ],
      safeZones: [
        { x: 24, y: 210, width: 92, height: 120, label: 'SAFE' },
        { x: 405, y: 225, width: 82, height: 90, label: 'SAFE' },
      ],
      toxicZones: [
        { x: 190, y: 170, width: 125, height: 200, drainRate: 22, label: 'TOXIC' },
        { x: 370, y: 50, width: 135, height: 140, drainRate: 24, label: 'TOXIC' },
        { x: 370, y: 350, width: 135, height: 140, drainRate: 24, label: 'TOXIC' },
        { x: 565, y: 70, width: 130, height: 160, drainRate: 25, label: 'TOXIC' },
        { x: 565, y: 310, width: 130, height: 160, drainRate: 25, label: 'TOXIC' },
      ],
      movingHazards: [
        {
          x: 195,
          y: 50,
          width: 90,
          height: 75,
          vx: 0,
          vy: 130,
          minY: 35,
          maxY: height - 110,
          drainRate: 28,
          label: 'SURGE',
        },
        {
          x: 375,
          y: height / 2 - 38,
          width: 95,
          height: 76,
          vx: 130,
          vy: 0,
          minX: 365,
          maxX: 590,
          drainRate: 28,
          label: 'DRIFT',
        },
        {
          x: 565,
          y: 80,
          width: 85,
          height: 75,
          vx: 95,
          vy: 95,
          minX: 555,
          maxX: 615,
          minY: 50,
          maxY: height - 125,
          drainRate: 30,
          label: 'VORTEX',
        },
      ],
      refillStations: [
        { x: 240, y: 255, width: 28, height: 28, amount: 45, collected: false },
        { x: 615, y: 120, width: 28, height: 28, amount: 45, collected: false },
      ],
      objectives: [
        { x: 240, y: 45, width: 28, height: 28, activated: false, label: 'NODE' },
        { x: 615, y: 465, width: 28, height: 28, activated: false, label: 'NODE' },
      ],
      exit: {
        x: width - 84,
        y: height / 2 - 45,
        width: 56,
        height: 90,
        label: 'EXIT',
      },
      tutorialHints: [],
    };
  }

  if (level === 4) {
    return {
      width,
      height,
      walls: [
        { x: 160, y: 80, width: 28, height: 170 },
        { x: 160, y: 310, width: 28, height: 150 },
        { x: 340, y: 0, width: 28, height: 180 },
        { x: 340, y: 360, width: 28, height: 180 },
        { x: 540, y: 120, width: 28, height: 300 },
        { x: 730, y: 0, width: 28, height: 190 },
        { x: 730, y: 350, width: 28, height: 190 },
      ],
      safeZones: [
        { x: 24, y: 210, width: 96, height: 120, label: 'SAFE' },
        { x: 420, y: 220, width: 84, height: 100, label: 'SAFE' },
        { x: 620, y: 40, width: 84, height: 90, label: 'SAFE' },
      ],
      toxicZones: [
        { x: 210, y: 140, width: 110, height: 260, drainRate: 20, label: 'TOXIC' },
        { x: 385, y: 60, width: 135, height: 130, drainRate: 22, label: 'TOXIC' },
        { x: 385, y: 350, width: 135, height: 130, drainRate: 22, label: 'TOXIC' },
        { x: 590, y: 190, width: 120, height: 220, drainRate: 24, label: 'TOXIC' },
      ],
      movingHazards: [
        {
          x: 205,
          y: 60,
          width: 90,
          height: 80,
          vx: 0,
          vy: 120,
          minY: 40,
          maxY: height - 120,
          drainRate: 26,
          label: 'SURGE',
        },
        {
          x: 590,
          y: height / 2 - 40,
          width: 95,
          height: 80,
          vx: 125,
          vy: 0,
          minX: 575,
          maxX: 780,
          drainRate: 26,
          label: 'DRIFT',
        },
      ],
      obstacles: [
        { x: 250, y: 245, width: 42, height: 42 },
        { x: 455, y: 120, width: 42, height: 42 },
        { x: 455, y: 375, width: 42, height: 42 },
        { x: 645, y: 250, width: 44, height: 44 },
      ],
      refillStations: [
        { x: 255, y: 95, width: 30, height: 30, amount: 40, collected: false },
        { x: 635, y: 430, width: 30, height: 30, amount: 40, collected: false },
      ],
      exit: {
        x: width - 84,
        y: height / 2 - 45,
        width: 56,
        height: 90,
        label: 'EXIT',
      },
      tutorialHints: [],
    };
  }

  if (level === 3) {
    return {
      width,
      height,
      walls: [
        { x: 180, y: 0, width: 28, height: 200 },
        { x: 180, y: 300, width: 28, height: 240 },
        { x: 380, y: 120, width: 28, height: 280 },
        { x: 580, y: 0, width: 28, height: 180 },
        { x: 580, y: 320, width: 28, height: 220 },
        { x: 760, y: 140, width: 28, height: 240 },
      ],
      safeZones: [
        { x: 24, y: 210, width: 96, height: 120, label: 'SAFE' },
        { x: 260, y: 220, width: 84, height: 100, label: 'SAFE' },
        { x: 640, y: 215, width: 84, height: 100, label: 'SAFE' },
      ],
      toxicZones: [
        { x: 130, y: 140, width: 120, height: 260, drainRate: 18, label: 'TOXIC' },
        { x: 420, y: 60, width: 140, height: 180, drainRate: 20, label: 'TOXIC' },
        { x: 420, y: 300, width: 140, height: 180, drainRate: 20, label: 'TOXIC' },
        { x: 630, y: 60, width: 110, height: 130, drainRate: 22, label: 'TOXIC' },
        { x: 630, y: 350, width: 110, height: 130, drainRate: 22, label: 'TOXIC' },
      ],
      movingHazards: [
        {
          x: 245,
          y: 60,
          width: 95,
          height: 80,
          vx: 0,
          vy: 110,
          minY: 40,
          maxY: height - 120,
          drainRate: 24,
          label: 'SURGE',
        },
        {
          x: 420,
          y: height / 2 - 40,
          width: 100,
          height: 80,
          vx: 115,
          vy: 0,
          minX: 415,
          maxX: 650,
          drainRate: 24,
          label: 'DRIFT',
        },
      ],
      exit: {
        x: width - 84,
        y: height / 2 - 45,
        width: 56,
        height: 90,
        label: 'EXIT',
      },
      tutorialHints: [],
    };
  }

  if (level === 2) {
    return {
      width,
      height,
      walls: [
        { x: 200, y: 70, width: 28, height: 180 },
        { x: 200, y: 310, width: 28, height: 160 },
        { x: 420, y: 0, width: 28, height: 190 },
        { x: 420, y: 340, width: 28, height: 200 },
        { x: 650, y: 120, width: 28, height: 300 },
      ],
      safeZones: [
        { x: 24, y: 210, width: 96, height: 120, label: 'SAFE' },
        { x: 290, y: 220, width: 90, height: 100, label: 'SAFE' },
        { x: 520, y: 220, width: 90, height: 100, label: 'SAFE' },
      ],
      toxicZones: [
        { x: 140, y: 120, width: 130, height: 300, drainRate: 16, label: 'TOXIC' },
        { x: 380, y: 140, width: 120, height: 260, drainRate: 18, label: 'TOXIC' },
        { x: 600, y: 60, width: 150, height: 180, drainRate: 20, label: 'TOXIC' },
        { x: 600, y: 300, width: 150, height: 180, drainRate: 20, label: 'TOXIC' },
      ],
      movingHazards: [
        {
          x: 280,
          y: 60,
          width: 110,
          height: 90,
          vx: 0,
          vy: 95,
          minY: 40,
          maxY: height - 130,
          drainRate: 24,
          label: 'SURGE',
        },
        {
          x: 500,
          y: height - 150,
          width: 110,
          height: 90,
          vx: 0,
          vy: -105,
          minY: 40,
          maxY: height - 130,
          drainRate: 24,
          label: 'SURGE',
        },
      ],
      exit: {
        x: width - 84,
        y: height / 2 - 45,
        width: 56,
        height: 90,
        label: 'EXIT',
      },
      tutorialHints: [],
    };
  }

  return {
    width,
    height,
    walls: [
      { x: 240, y: 0, width: 32, height: 210 },
      { x: 240, y: 310, width: 32, height: 230 },
      { x: 520, y: 120, width: 32, height: 300 },
      { x: 740, y: 0, width: 32, height: 180 },
      { x: 740, y: 340, width: 32, height: 200 },
    ],
    safeZones: [
      { x: 30, y: 190, width: 120, height: 160, label: 'SAFE' },
      { x: 360, y: 210, width: 100, height: 120, label: 'SAFE' },
    ],
    toxicZones: [
      { x: 180, y: 180, width: 150, height: 180, drainRate: 12, label: 'TOXIC' },
      { x: 480, y: 60, width: 160, height: 160, drainRate: 14, label: 'TOXIC' },
      { x: 480, y: 320, width: 160, height: 160, drainRate: 14, label: 'TOXIC' },
      { x: 680, y: 170, width: 140, height: 200, drainRate: 16, label: 'TOXIC' },
    ],
    movingHazards: [],
    exit: {
      x: width - 90,
      y: height / 2 - 45,
      width: 60,
      height: 90,
      label: 'EXIT',
    },
    tutorialHints: [
      { x: 90, y: 155, text: '1. SAFE ZONE: Recharges filter' },
      { x: 255, y: 155, text: '2. TOXIC ZONE: Drains filter' },
      { x: 410, y: 185, text: '3. Recharge here' },
      { x: 860, y: 195, text: '4. Reach EXIT' },
    ],
  };
}

/**
 * Update dynamic hazard patterns in the world.
 * @param {number} deltaTime
 * @param {ReturnType<typeof createWorld>} world
 */
export function updateWorld(deltaTime, world) {
  if (!world.movingHazards) return;
  for (const hazard of world.movingHazards) {
    hazard.x += hazard.vx * deltaTime;
    hazard.y += hazard.vy * deltaTime;

    if (hazard.minX !== undefined && hazard.maxX !== undefined) {
      if (hazard.x <= hazard.minX) {
        hazard.x = hazard.minX;
        hazard.vx = Math.abs(hazard.vx);
      } else if (hazard.x >= hazard.maxX) {
        hazard.x = hazard.maxX;
        hazard.vx = -Math.abs(hazard.vx);
      }
    }

    if (hazard.minY !== undefined && hazard.maxY !== undefined) {
      if (hazard.y <= hazard.minY) {
        hazard.y = hazard.minY;
        hazard.vy = Math.abs(hazard.vy);
      } else if (hazard.y >= hazard.maxY) {
        hazard.y = hazard.maxY;
        hazard.vy = -Math.abs(hazard.vy);
      }
    }
  }
}

/**
 * Render the game world (grid, safe zones, walls, exit).
 * @param {CanvasRenderingContext2D} ctx
 * @param {ReturnType<typeof createWorld>} world
 */
export function renderWorld(ctx, world) {
  const { width, height, walls, obstacles, refillStations, objectives, safeZones, toxicZones, movingHazards, exit, tutorialHints } = world;

  // Subtle floor grid
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1;
  const gridSize = 40;
  for (let x = gridSize; x < width; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = gridSize; y < height; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Safe zones
  for (const zone of safeZones) {
    ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.fillRect(zone.x, zone.y, zone.width, zone.height);

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.strokeRect(zone.x, zone.y, zone.width, zone.height);
    ctx.setLineDash([]);

    ctx.fillStyle = '#7dd3fc';
    ctx.font = 'bold 12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(zone.label, zone.x + zone.width / 2, zone.y + 18);
  }

  // Toxic zones
  for (const zone of toxicZones) {
    ctx.fillStyle = 'rgba(163, 230, 53, 0.16)';
    ctx.fillRect(zone.x, zone.y, zone.width, zone.height);

    ctx.strokeStyle = '#a3e635';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 4]);
    ctx.strokeRect(zone.x, zone.y, zone.width, zone.height);
    ctx.setLineDash([]);

    ctx.fillStyle = '#bef264';
    ctx.font = 'bold 12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(zone.label, zone.x + zone.width / 2, zone.y + 18);
  }

  // Moving hazard patterns (Level 2)
  if (movingHazards) {
    for (const hazard of movingHazards) {
      ctx.fillStyle = 'rgba(249, 115, 22, 0.24)';
      ctx.fillRect(hazard.x, hazard.y, hazard.width, hazard.height);

      ctx.strokeStyle = '#fb923c';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(hazard.x, hazard.y, hazard.width, hazard.height);

      ctx.fillStyle = '#fed7aa';
      ctx.font = 'bold 12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(hazard.label, hazard.x + hazard.width / 2, hazard.y + hazard.height / 2);
    }
  }

  // Filter refill stations
  if (refillStations) {
    for (const station of refillStations) {
      if (station.collected) continue;
      ctx.fillStyle = 'rgba(16, 185, 129, 0.25)';
      ctx.fillRect(station.x, station.y, station.width, station.height);
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 2;
      ctx.strokeRect(station.x, station.y, station.width, station.height);

      ctx.fillStyle = '#6ee7b7';
      ctx.font = 'bold 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('+', station.x + station.width / 2, station.y + station.height / 2);
    }
  }

  // Final level objectives (containment nodes)
  const exitLocked = Boolean(objectives && objectives.some((obj) => !obj.activated));
  if (objectives) {
    for (const obj of objectives) {
      ctx.fillStyle = obj.activated ? 'rgba(74, 222, 128, 0.25)' : 'rgba(250, 204, 21, 0.25)';
      ctx.fillRect(obj.x, obj.y, obj.width, obj.height);
      ctx.strokeStyle = obj.activated ? '#4ade80' : '#facc15';
      ctx.lineWidth = 2;
      ctx.strokeRect(obj.x, obj.y, obj.width, obj.height);

      ctx.fillStyle = obj.activated ? '#86efac' : '#fde047';
      ctx.font = 'bold 10px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(obj.activated ? 'ON' : obj.label, obj.x + obj.width / 2, obj.y + obj.height / 2);
    }
  }

  // Exit zone
  ctx.fillStyle = exitLocked ? 'rgba(248, 113, 113, 0.2)' : 'rgba(74, 222, 128, 0.2)';
  ctx.fillRect(exit.x, exit.y, exit.width, exit.height);
  ctx.strokeStyle = exitLocked ? '#f87171' : '#4ade80';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(exit.x, exit.y, exit.width, exit.height);

  ctx.fillStyle = exitLocked ? '#fca5a5' : '#86efac';
  ctx.font = 'bold 13px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(exitLocked ? 'LOCKED' : exit.label, exit.x + exit.width / 2, exit.y + exit.height / 2);

  // Solid walls
  for (const wall of walls) {
    ctx.fillStyle = '#334155';
    ctx.fillRect(wall.x, wall.y, wall.width, wall.height);
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.strokeRect(wall.x + 1, wall.y + 1, wall.width - 2, wall.height - 2);
  }

  // Environmental obstacles (crates / debris)
  if (obstacles) {
    for (const obs of obstacles) {
      ctx.fillStyle = '#451a03';
      ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 2;
      ctx.strokeRect(obs.x + 1, obs.y + 1, obs.width - 2, obs.height - 2);

      ctx.beginPath();
      ctx.moveTo(obs.x + 4, obs.y + 4);
      ctx.lineTo(obs.x + obs.width - 4, obs.y + obs.height - 4);
      ctx.moveTo(obs.x + obs.width - 4, obs.y + 4);
      ctx.lineTo(obs.x + 4, obs.y + obs.height - 4);
      ctx.stroke();
    }
  }

  // Tutorial hints (Level 1)
  if (tutorialHints && tutorialHints.length > 0) {
    ctx.font = '600 12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const hint of tutorialHints) {
      const paddingX = 8;
      const textWidth = ctx.measureText(hint.text).width;
      const boxW = textWidth + paddingX * 2;
      const boxH = 22;

      ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
      ctx.fillRect(hint.x - boxW / 2, hint.y - boxH / 2, boxW, boxH);
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1;
      ctx.strokeRect(hint.x - boxW / 2, hint.y - boxH / 2, boxW, boxH);

      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(hint.text, hint.x, hint.y);
    }
  }
}
