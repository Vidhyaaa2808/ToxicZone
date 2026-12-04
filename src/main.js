/**
 * Toxic Zone - Entry Point
 * Phase 2: Main menu and game state transition
 */

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const mainMenu = document.getElementById('mainMenu');
const startGameBtn = document.getElementById('startGameBtn');

const GAME_STATES = {
  MENU: 'menu',
  PLAYING: 'playing',
};

let gameState = GAME_STATES.MENU;
let lastTimestamp = 0;

/**
 * Transition from the main menu into the active game state.
 */
function startGame() {
  if (gameState !== GAME_STATES.MENU) return;
  gameState = GAME_STATES.PLAYING;
  mainMenu.classList.add('hidden');
}

startGameBtn.addEventListener('click', startGame);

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
  void deltaTime;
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
    ctx.fillStyle = '#64748b';
    ctx.font = '16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Game Started — Ready for Phase 3', canvas.width / 2, canvas.height / 2);
  }
}

/**
 * Main game loop driven by requestAnimationFrame.
 * @param {number} timestamp - High-resolution timestamp from requestAnimationFrame.
 */
function gameLoop(timestamp) {
  const deltaTime = lastTimestamp ? (timestamp - lastTimestamp) / 1000 : 0;
  lastTimestamp = timestamp;

  update(deltaTime);
  render();

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
