# Breakout Arcade (JavaScript)

A responsive canvas Breakout game with keyboard controls, brick collisions, score, lives, pause, and replay. No libraries or build step are needed.

## Requirements and run
- Any modern browser
- Open `index.html` directly, or serve this folder with `python -m http.server 8000` and visit `http://localhost:8000`.

## Controls
- Left / Right arrows or A / D: move paddle
- Space: launch ball or restart after a game
- P: pause / resume

## Manual test checklist
- Paddle stays inside the playfield.
- Ball bounces off walls and paddle; bricks disappear and add points.
- Losing the ball reduces lives; zero lives ends the game.
- Clearing all bricks wins; pause and restart work.
