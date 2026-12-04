# Toxic Zone

A 2D survival web game built with HTML5 Canvas, CSS, and JavaScript.

## Overview

Move through contaminated areas while managing filter capacity. Reach the level exit before your protective filter is exhausted.

## Gameplay & Levels

- **Level 1 (Tutorial):** Introduces safe zones (filter recharge), toxic zones (filter drain), and reaching the exit.
- **Level 2 (Arena):** Introduces competing moving hazard patterns (`SURGE`) alongside denser toxic zones.

## Controls

- **Move:** `Arrow Keys` or `W` `A` `S` `D`
- **Start:** `Enter` / `Space` or click **Start Game**
- **Restart:** Click **Restart** in the HUD or **Play Again / Try Again** on end screens

## Project Structure

- `index.html` — Main HTML document, canvas stage, HUD, and menu/end overlays
- `styles.css` — Responsive 16:9 layout, HUD, and overlay styling
- `src/main.js` — Game loop (`requestAnimationFrame`), state management, and scoring
- `src/input.js` — Keyboard input handler
- `src/player.js` — Player character movement, collision integration, and rendering
- `src/world.js` — Level 1 & Level 2 arenas, safe/toxic zones, moving hazards, and tutorial hints
- `src/collision.js` — AABB overlap checks and axis-separated wall collision resolution
- `src/filter.js` — Protective filter capacity drain and safe-zone recharge
- `src/hud.js` — HUD updates for level, filter bar, timer, and score
- `src/audio.js` — Web Audio API synthesized sound effects

## Running Locally

Serve the project directory with any static HTTP server (for example `python3 -m http.server 8000`) and open `http://localhost:8000` in a modern browser.
