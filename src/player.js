/**
 * Toxic Zone - Player Character
 * Handles player position, movement, collision resolution, and rendering.
 */

import { moveWithCollisions } from './collision.js';

export class Player {
  /**
   * @param {number} x - Initial X position (top-left).
   * @param {number} y - Initial Y position (top-left).
   */
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = 28;
    this.height = 28;
    this.speed = 220; // pixels per second
  }

  /**
   * Reset player to a specific position.
   * @param {number} x
   * @param {number} y
   */
  reset(x, y) {
    this.x = x;
    this.y = y;
  }

  /**
   * Update player position based on input, resolving wall collisions and arena bounds.
   * @param {number} deltaTime - Elapsed time in seconds.
   * @param {{ x: number, y: number }} moveVec - Normalized movement vector.
   * @param {{ width: number, height: number }} bounds - Arena dimensions.
   * @param {Array<{ x: number, y: number, width: number, height: number }>} walls - Solid walls.
   */
  update(deltaTime, moveVec, bounds, walls = []) {
    const dx = moveVec.x * this.speed * deltaTime;
    const dy = moveVec.y * this.speed * deltaTime;
    moveWithCollisions(this, dx, dy, walls, bounds);
  }

  /**
   * Render the player character (hazmat survivor) on the canvas.
   * @param {CanvasRenderingContext2D} ctx
   * @param {{ inSafeZone?: boolean, inToxicZone?: boolean }} [status]
   */
  render(ctx, status = {}) {
    const { x, y, width, height } = this;

    // Status aura
    if (status.inToxicZone) {
      ctx.fillStyle = 'rgba(163, 230, 53, 0.28)';
      ctx.fillRect(x - 4, y - 4, width + 8, height + 8);
    } else if (status.inSafeZone) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.fillRect(x - 4, y - 4, width + 8, height + 8);
    }

    // Suit body
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(x, y, width, height);

    // Suit outline
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, width - 2, height - 2);

    // Respirator visor
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(x + 6, y + 6, width - 12, 8);

    // Visor highlight
    ctx.fillStyle = '#7dd3fc';
    ctx.fillRect(x + 8, y + 8, width - 18, 3);
  }
}
