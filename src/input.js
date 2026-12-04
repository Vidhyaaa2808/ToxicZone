/**
 * Toxic Zone - Keyboard Input Handler
 * Tracks directional movement keys (Arrow keys and WASD).
 */

export function createInputHandler() {
  const pressedKeys = new Set();

  const onKeyDown = (event) => {
    const key = event.key.toLowerCase();
    if (
      key === 'arrowup' ||
      key === 'arrowdown' ||
      key === 'arrowleft' ||
      key === 'arrowright' ||
      key === 'w' ||
      key === 'a' ||
      key === 's' ||
      key === 'd'
    ) {
      pressedKeys.add(key);
    }
  };

  const onKeyUp = (event) => {
    pressedKeys.delete(event.key.toLowerCase());
  };

  const onBlur = () => {
    pressedKeys.clear();
  };

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onBlur);

  return {
    /**
     * Returns a normalized { x, y } movement vector in [-1, 1].
     */
    getMovementVector() {
      let x = 0;
      let y = 0;

      if (pressedKeys.has('arrowleft') || pressedKeys.has('a')) x -= 1;
      if (pressedKeys.has('arrowright') || pressedKeys.has('d')) x += 1;
      if (pressedKeys.has('arrowup') || pressedKeys.has('w')) y -= 1;
      if (pressedKeys.has('arrowdown') || pressedKeys.has('s')) y += 1;

      if (x !== 0 && y !== 0) {
        const invSqrt2 = 1 / Math.SQRT2;
        x *= invSqrt2;
        y *= invSqrt2;
      }

      return { x, y };
    },

    clear() {
      pressedKeys.clear();
    },
  };
}
