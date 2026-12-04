/**
 * Toxic Zone - Filter Capacity System
 * Manages protective filter capacity, toxic drain, and safe-zone recharge.
 */

export class FilterSystem {
  /**
   * @param {number} maxCapacity - Maximum filter capacity (default 100).
   */
  constructor(maxCapacity = 100) {
    this.maxCapacity = maxCapacity;
    this.capacity = maxCapacity;
    this.ambientDrainRate = 1.5; // gentle drain outside safe zones
    this.rechargeRate = 24; // fast recharge inside safe zones
  }

  /**
   * Reset filter capacity to full.
   */
  reset() {
    this.capacity = this.maxCapacity;
  }

  /**
   * Instantly refill filter capacity by a given amount.
   * @param {number} amount
   */
  refill(amount) {
    this.capacity = Math.min(this.maxCapacity, this.capacity + amount);
  }

  /**
   * Update filter capacity based on player's current zone.
   * @param {number} deltaTime - Elapsed time in seconds.
   * @param {{ inSafeZone: boolean, inToxicZone: boolean, toxicDrainRate: number }} status
   */
  update(deltaTime, { inSafeZone, inToxicZone, toxicDrainRate }) {
    if (inSafeZone) {
      this.capacity = Math.min(
        this.maxCapacity,
        this.capacity + this.rechargeRate * deltaTime
      );
      return;
    }

    const drain = inToxicZone ? toxicDrainRate : this.ambientDrainRate;
    this.capacity = Math.max(0, this.capacity - drain * deltaTime);
  }

  /**
   * @returns {boolean} True if filter capacity is exhausted.
   */
  isExhausted() {
    return this.capacity <= 0;
  }

  /**
   * @returns {number} Filter capacity percentage (0-100).
   */
  getPercentage() {
    return Math.round((this.capacity / this.maxCapacity) * 100);
  }
}
