/**
 * Toxic Zone - HUD Controller
 * Updates level, filter capacity bar, timer, and score in the DOM HUD.
 */

export function createHud() {
  const hudEl = document.getElementById('gameHud');
  const levelEl = document.getElementById('hudLevel');
  const filterFillEl = document.getElementById('hudFilterFill');
  const filterTextEl = document.getElementById('hudFilterText');
  const filterBarEl = filterFillEl.parentElement;
  const timerEl = document.getElementById('hudTimer');
  const scoreEl = document.getElementById('hudScore');

  function formatTime(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = Math.floor(totalSeconds % 60);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  return {
    show() {
      hudEl.classList.remove('hidden');
    },

    hide() {
      hudEl.classList.add('hidden');
    },

    update({ level, filterPercent, elapsedSeconds, score }) {
      levelEl.textContent = String(level);

      const clamped = Math.max(0, Math.min(100, filterPercent));
      filterFillEl.style.width = `${clamped}%`;
      filterBarEl.setAttribute('aria-valuenow', String(clamped));
      filterTextEl.textContent = `${clamped}%`;

      filterFillEl.classList.toggle('warning', clamped <= 50 && clamped > 25);
      filterFillEl.classList.toggle('critical', clamped <= 25);

      timerEl.textContent = formatTime(elapsedSeconds);
      scoreEl.textContent = String(score);
    },
  };
}
