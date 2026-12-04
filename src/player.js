/**
 * Toxic Zone - Player Character
 * Handles player position, movement, bounds clamping, and rendering.
 */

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
   * Update player position based on input and clamp to arena bounds.
   * @param {number} deltaTime - Elapsed time in seconds.
   * @param {{ x: number, y: number }} moveVec - Normalized movement vector.
   * @param {{ width: number, height: number }} bounds - Arena dimensions.
   */
  update(deltaTime, moveVec, bounds) {
    this.x += moveVec.x * this.speed * deltaTime;
    this.y += moveVec.y * this.speed * deltaTime;

    if (this.x < 0) this.x = 0;
    if (this.y < 0) this.y = 0;
    if (this.x + this.width > bounds.width) {
      this.x = bounds.width - this.width;
    }
    if (this.y + this.height > bounds.height) {
      this.y = bounds.height - this.height;
    }
  }

  /**
   * Render the player character (hazmat survivor) on the canvas.
   * @param {CanvasRenderingContext2D} ctx
   */
  render(ctx) {
    const { x, y, width, height } = this;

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
