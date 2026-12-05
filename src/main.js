/**
 * Toxic Zone - Entry Point
 * Phase 3: Player character movement and rendering
 */

import { createInputHandler } from './input.js';
import { Player } from './player.js';
import { createWorld, updateWorld, renderWorld } from './world.js';
import { isInsideAny, rectsOverlap } from './collision.js';
import { FilterSystem } from './filter.js';
import { createHud } from './hud.js';
import { createAudioFeedback } from './audio.js';
import { loadProgress, saveProgress } from './storage.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const mainMenu = document.getElementById('mainMenu');
const levelSelectGrid = document.getElementById('levelSelectGrid');
const startGameBtn = document.getElementById('startGameBtn');
const levelCompleteOverlay = document.getElementById('levelCompleteOverlay');
const levelCompleteStats = document.getElementById('levelCompleteStats');
const nextLevelBtn = document.getElementById('nextLevelBtn');
const winOverlay = document.getElementById('winOverlay');
const winStats = document.getElementById('winStats');
const winRestartBtn = document.getElementById('winRestartBtn');
const winMenuBtn = document.getElementById('winMenuBtn');
const loseOverlay = document.getElementById('loseOverlay');
const loseStats = document.getElementById('loseStats');
const loseRestartBtn = document.getElementById('loseRestartBtn');
const hudRestartBtn = document.getElementById('hudRestartBtn');

const GAME_STATES = {
  MENU: 'menu',
  PLAYING: 'playing',
  LEVEL_COMPLETE: 'level_complete',
  WIN: 'win',
  LOSE: 'lose',
};

let gameState = GAME_STATES.MENU;
let lastTimestamp = 0;
let inToxicZone = false;
let inSafeZone = false;
let elapsedSeconds = 0;
let score = 0;
let currentLevel = 1;
const savedProgress = loadProgress();
let unlockedLevel = savedProgress.unlockedLevel;
let bestScore = savedProgress.bestScore;
const TOTAL_LEVELS = 5;

let input = createInputHandler();
let world = createWorld(canvas.width, canvas.height, 1);
const player = new Player(80, canvas.height / 2 - 14);
const filterSystem = new FilterSystem(100);
const hud = createHud();
const audio = createAudioFeedback();

/**
 * Transition from the main menu into the active game state.
 */
function renderLevelSelect() {
  levelSelectGrid.innerHTML = '';
  for (let lvl = 1; lvl <= TOTAL_LEVELS; lvl += 1) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'level-btn';
    const isUnlocked = lvl <= unlockedLevel;
    btn.disabled = !isUnlocked;
    btn.textContent = isUnlocked ? `L${lvl}` : `L${lvl} 🔒`;
    btn.title = isUnlocked ? `Play Level ${lvl}` : `Complete Level ${lvl - 1} to unlock`;
    btn.addEventListener('click', () => startLevel(lvl));
    levelSelectGrid.appendChild(btn);
  }
}

function startLevel(level) {
  if (level > unlockedLevel) return;
  mainMenu.classList.add('hidden');
  levelCompleteOverlay.classList.add('hidden');
  winOverlay.classList.add('hidden');
  loseOverlay.classList.add('hidden');

  currentLevel = level;
  score = 0;
  elapsedSeconds = 0;
  inToxicZone = false;
  inSafeZone = false;
  world = createWorld(canvas.width, canvas.height, level);
  player.reset(level === 2 ? 56 : 80, canvas.height / 2 - 14);
  filterSystem.reset();
  gameState = GAME_STATES.PLAYING;
  hud.show();
  hud.update({
    level: currentLevel,
    filterPercent: filterSystem.getPercentage(),
    elapsedSeconds,
    score,
  });
  input.clear();
}

function startGame() {
  if (gameState !== GAME_STATES.MENU) return;
  startLevel(1);
}

renderLevelSelect();

function calculateLevelScore(level, filterPercent, timeSeconds) {
  const baseBonus = level * 500;
  const filterBonus = filterPercent * 10;
  const timeBonus = Math.max(0, Math.round(300 - timeSeconds * 5));
  return baseBonus + filterBonus + timeBonus;
}

function handleLevelComplete() {
  input.clear();
  const filterPct = filterSystem.getPercentage();
  const levelScore = calculateLevelScore(currentLevel, filterPct, elapsedSeconds);
  score += levelScore;
  hud.update({
    level: currentLevel,
    filterPercent: filterPct,
    elapsedSeconds,
    score,
  });

  if (score > bestScore) {
    bestScore = score;
  }

  if (currentLevel >= TOTAL_LEVELS) {
    saveProgress({ unlockedLevel, bestScore });
    gameState = GAME_STATES.WIN;
    audio.playWin();
    winStats.textContent = `All 5 Sectors Cleared! Final Score: ${score} (Best: ${bestScore}) | Time: ${elapsedSeconds.toFixed(1)}s`;
    winOverlay.classList.remove('hidden');
    return;
  }

  if (currentLevel + 1 > unlockedLevel) {
    unlockedLevel = Math.min(TOTAL_LEVELS, currentLevel + 1);
    renderLevelSelect();
  }
  saveProgress({ unlockedLevel, bestScore });

  gameState = GAME_STATES.LEVEL_COMPLETE;
  audio.playLevelComplete();
  const overlayTitle = levelCompleteOverlay.querySelector('.menu-title');
  if (overlayTitle) {
    overlayTitle.textContent = `LEVEL ${currentLevel} COMPLETE`;
  }
  nextLevelBtn.textContent = `Continue to Level ${currentLevel + 1}`;
  levelCompleteStats.textContent = `Filter: ${filterPct}% | Time: ${elapsedSeconds.toFixed(1)}s | +${levelScore} pts`;
  levelCompleteOverlay.classList.remove('hidden');
}

function handleGameOver() {
  gameState = GAME_STATES.LOSE;
  audio.playLose();
  input.clear();
  loseStats.textContent = `Reached Level ${currentLevel} | Score: ${score}`;
  loseOverlay.classList.remove('hidden');
}

function restartGame() {
  mainMenu.classList.add('hidden');
  levelCompleteOverlay.classList.add('hidden');
  winOverlay.classList.add('hidden');
  loseOverlay.classList.add('hidden');

  currentLevel = 1;
  score = 0;
  elapsedSeconds = 0;
  inToxicZone = false;
  world = createWorld(canvas.width, canvas.height, 1);
  player.reset(80, canvas.height / 2 - 14);
  filterSystem.reset();
  gameState = GAME_STATES.PLAYING;
  hud.show();
  hud.update({
    level: currentLevel,
    filterPercent: filterSystem.getPercentage(),
    elapsedSeconds,
    score,
  });
  input.clear();
}

startGameBtn.addEventListener('click', startGame);
hudRestartBtn.addEventListener('click', restartGame);
winRestartBtn.addEventListener('click', restartGame);
winMenuBtn.addEventListener('click', () => {
  winOverlay.classList.add('hidden');
  hud.hide();
  gameState = GAME_STATES.MENU;
  renderLevelSelect();
  mainMenu.classList.remove('hidden');
});
loseRestartBtn.addEventListener('click', restartGame);
nextLevelBtn.addEventListener('click', () => {
  const nextLevel = currentLevel + 1;
  const savedScore = score;
  startLevel(nextLevel);
  score = savedScore;
  hud.update({
    level: currentLevel,
    filterPercent: filterSystem.getPercentage(),
    elapsedSeconds,
    score,
  });
});

window.addEventListener('keydown', (event) => {
  if (gameState === GAME_STATES.MENU && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    startGame();
  }
});

/**
 * Update game state for the current frame.
 * @param {number} deltaTime - Elapsed time in seconds since the last frame.
 */
function update(deltaTime) {
  if (gameState !== GAME_STATES.PLAYING) return;

  const moveVec = input.getMovementVector();
  const solidColliders = [...world.walls, ...(world.obstacles || [])];
  player.update(
    deltaTime,
    moveVec,
    { width: canvas.width, height: canvas.height },
    solidColliders
  );

  updateWorld(deltaTime, world);

  const allHazards = [...world.toxicZones, ...(world.movingHazards || [])];
  inToxicZone = isInsideAny(player, allHazards);
  inSafeZone = isInsideAny(player, world.safeZones);

  let toxicDrainRate = 0;
  if (inToxicZone) {
    audio.playHazardTick(performance.now());
    for (const zone of allHazards) {
      if (rectsOverlap(player, zone)) {
        toxicDrainRate = Math.max(toxicDrainRate, zone.drainRate);
      }
    }
  }

  filterSystem.update(deltaTime, {
    inSafeZone,
    inToxicZone,
    toxicDrainRate,
  });

  if (world.refillStations) {
    for (const station of world.refillStations) {
      if (!station.collected && rectsOverlap(player, station)) {
        station.collected = true;
        filterSystem.refill(station.amount);
        audio.playLevelComplete();
      }
    }
  }

  if (world.objectives) {
    for (const obj of world.objectives) {
      if (!obj.activated && rectsOverlap(player, obj)) {
        obj.activated = true;
        audio.playLevelComplete();
      }
    }
  }

  elapsedSeconds += deltaTime;
  hud.update({
    level: currentLevel,
    filterPercent: filterSystem.getPercentage(),
    elapsedSeconds,
    score,
  });

  if (filterSystem.isExhausted()) {
    handleGameOver();
    return;
  }

  const exitLocked = Boolean(world.objectives && world.objectives.some((obj) => !obj.activated));
  if (!exitLocked && rectsOverlap(player, world.exit)) {
    handleLevelComplete();
  }
}

/**
 * Render the current frame to the canvas.
 */
function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Base background
  ctx.fillStyle = '#111827';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (gameState === GAME_STATES.PLAYING) {
    renderWorld(ctx, world);
    player.render(ctx, { inSafeZone, inToxicZone });

    if (inToxicZone) {
      ctx.strokeStyle = 'rgba(163, 230, 53, 0.75)';
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);
    } else if (inSafeZone) {
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
      ctx.lineWidth = 3;
      ctx.strokeRect(1.5, 1.5, canvas.width - 3, canvas.height - 3);
    }
  }
}

/**
 * Main game loop driven by requestAnimationFrame.
 * @param {number} timestamp - High-resolution timestamp from requestAnimationFrame.
 */
function gameLoop(timestamp) {
  const rawDelta = lastTimestamp ? (timestamp - lastTimestamp) / 1000 : 0;
  const deltaTime = Math.min(rawDelta, 0.05);
  lastTimestamp = timestamp;

  update(deltaTime);
  render();

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
