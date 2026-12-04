/**
 * Toxic Zone - Collision System
 * Reusable AABB overlap checks and axis-separated wall collision resolution.
 */

/**
 * Check whether two axis-aligned bounding boxes overlap.
 * @param {{ x: number, y: number, width: number, height: number }} a
 * @param {{ x: number, y: number, width: number, height: number }} b
 * @returns {boolean}
 */
export function rectsOverlap(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

/**
 * Check whether an entity overlaps any zone in a list.
 * @param {{ x: number, y: number, width: number, height: number }} entity
 * @param {Array<{ x: number, y: number, width: number, height: number }>} zones
 * @returns {boolean}
 */
export function isInsideAny(entity, zones) {
  for (const zone of zones) {
    if (rectsOverlap(entity, zone)) {
      return true;
    }
  }
  return false;
}

/**
 * Clamp an entity within arena bounds.
 * @param {{ x: number, y: number, width: number, height: number }} entity
 * @param {{ width: number, height: number }} bounds
 */
export function clampToBounds(entity, bounds) {
  if (entity.x < 0) entity.x = 0;
  if (entity.y < 0) entity.y = 0;
  if (entity.x + entity.width > bounds.width) {
    entity.x = bounds.width - entity.width;
  }
  if (entity.y + entity.height > bounds.height) {
    entity.y = bounds.height - entity.height;
  }
}

/**
 * Move an entity with axis-separated wall collision resolution.
 * @param {{ x: number, y: number, width: number, height: number }} entity
 * @param {number} dx - Horizontal displacement.
 * @param {number} dy - Vertical displacement.
 * @param {Array<{ x: number, y: number, width: number, height: number }>} walls
 * @param {{ width: number, height: number }} bounds
 */
export function moveWithCollisions(entity, dx, dy, walls, bounds) {
  // Horizontal axis
  entity.x += dx;
  for (const wall of walls) {
    if (rectsOverlap(entity, wall)) {
      if (dx > 0) {
        entity.x = wall.x - entity.width;
      } else if (dx < 0) {
        entity.x = wall.x + wall.width;
      }
    }
  }

  // Vertical axis
  entity.y += dy;
  for (const wall of walls) {
    if (rectsOverlap(entity, wall)) {
      if (dy > 0) {
        entity.y = wall.y - entity.height;
      } else if (dy < 0) {
        entity.y = wall.y + wall.height;
      }
    }
  }

  clampToBounds(entity, bounds);
}
