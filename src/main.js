/**
 * Toxic Zone - Entry Point
 * Phase 1: Project setup (Canvas initialization and requestAnimationFrame loop)
 */

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let lastTimestamp = 0;

/**
 * Update game state for the current frame.
 * @param {number} deltaTime - Elapsed time in seconds since the last frame.
 */
function update(deltaTime) {
  // Game logic will be added in subsequent phases.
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

  // Subtle setup indicator
  ctx.fillStyle = '#64748b';
  ctx.font = '16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('TOXIC ZONE — Engine Ready', canvas.width / 2, canvas.height / 2);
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
