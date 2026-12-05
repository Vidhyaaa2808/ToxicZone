# Toxic Zone

A 2D survival web game built with HTML5 Canvas, CSS, and JavaScript.

## Overview

Move through contaminated areas while managing filter capacity across 5 progressively challenging levels. Reach the level exit before your protective filter is exhausted.

## Gameplay & Levels

- **Level 1 (Tutorial):** Introduces safe zones (filter recharge), toxic zones (filter drain), and reaching the exit.
- **Level 2 (Arena):** Introduces competing moving hazard patterns (`SURGE`) alongside denser toxic zones.
- **Level 3 (Industrial Sector):** Adds multi-axis moving hazards (`SURGE` and `DRIFT`).
- **Level 4 (Containment Facility):** Adds environmental obstacles and `+` filter refill stations.
- **Level 5 (Final Core):** Combines obstacles, refill stations, 3 moving hazards (`SURGE`, `DRIFT`, `VORTEX`), and 2 containment `NODE` objectives required to unlock the exit.

## Controls

- **Move:** `Arrow Keys` or `W` `A` `S` `D`
- **Start / Level Select:** `Enter` / `Space`, **Start Game**, or select any unlocked level (`L1`–`L5`)
- **Restart:** Click **Restart** in the HUD or **Play Again / Try Again** on end screens

## Project Structure

- `index.html` — Main HTML document, canvas stage, HUD, and menu/end overlays
- `styles.css` — Responsive 16:9 layout, HUD, level selection, and overlay styling
- `src/main.js` — Game loop (`requestAnimationFrame`), state management, scoring, and progression
- `src/input.js` — Keyboard input handler
- `src/player.js` — Player character movement, collision integration, and rendering
- `src/world.js` — Levels 1–5 arenas, safe/toxic zones, obstacles, refill stations, objectives, and moving hazards
- `src/collision.js` — AABB overlap checks and axis-separated wall/obstacle collision resolution
- `src/filter.js` — Protective filter capacity drain, refill, and safe-zone recharge
- `src/hud.js` — HUD updates for level, filter bar, timer, and score
- `src/audio.js` — Web Audio API synthesized sound effects
- `src/storage.js` — `localStorage` persistence for unlocked levels and best score

## Running Locally

Serve the project directory with any static HTTP server (for example `python3 -m http.server 8000`) and open `http://localhost:8000` in a modern browser.
