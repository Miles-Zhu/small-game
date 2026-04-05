# Snake Game Project Overview

This is a single-page Snake game built with `HTML + Tailwind CSS + vanilla JavaScript`. The project structure is simple and well-suited for practicing DOM manipulation, timer control, keyboard interaction, and basic game logic.

## Project Structure

- `index.html`
  The page structure and game interface.
- `styles.css`
  Additional page styles, including the background effects and board grid layout.
- `script.js`
  The core game logic, including snake movement, food generation, score calculation, collision detection, and pause control.

## Feature Breakdown

### 1. Page Layout

The page is mainly divided into two sections:

- Left info panel
  Displays the game title, gameplay instructions, current score, best score, game status, and the start and restart buttons.
- Right game area
  Displays the Snake game board.

The overall page uses Tailwind CSS for the base layout and visual style, including:

- Card-style containers
- Semi-transparent panels
- A gradient background atmosphere
- Styled buttons and score modules

## 2. Board System

The game board is a `20 x 20` grid.

In `script.js`:

- `boardSize = 20`
  Defines the board size.
- `createCell()`
  Dynamically creates each grid cell.
- `cells`
  Stores all cell elements, for a total of `400`.
- `getIndex(x, y)`
  Converts 2D coordinates into a 1D array index so the corresponding cell can be found easily.

In `styles.css`:

- `.board-grid`
  Uses CSS Grid to render the board as a fixed `20 x 20` layout.

## 3. Snake Initialization and Movement

Before the game starts, the snake's position and direction are initialized:

- The snake starts with a length of 3
- Its initial position is near the center of the board
- It moves to the right by default

Related logic:

- `initializeGame()`
  Resets the snake, direction, score, and state, then generates food.
- `tick()`
  Runs one game update per frame:
  - Reads the next movement direction
  - Calculates the new head position
  - Checks for wall collisions or self-collisions
  - Adds score and grows the snake if food is eaten
  - Removes the tail if no food is eaten, keeping the length unchanged

## 4. Food Generation

Food appears randomly in an empty position on the board.

Related logic:

- `randomPosition()`
  Generates a random coordinate.
- `placeFood()`
  If the random position lands on the snake's body, it keeps generating a new position until an empty cell is found.

This ensures food never spawns on the snake.

## 5. Rendering Mechanism

The game is not rendered with `canvas`. Instead, it works by changing the classes of each `div` in the grid.

Related logic:

- `render()`
  Handles refreshing the board each frame:
  - Resets all cells to the default color first
  - Applies a brighter style to the snake head
  - Applies a green style to the snake body
  - Applies a red dot style to the food

This approach is intuitive and helpful for beginners learning how game rendering works.

## 6. Score and Best Score

Each food item increases the score by `10`.

Related logic:

- `score`
  The current score.
- `bestScore`
  The highest score achieved so far.
- `updateScore()`
  Updates the current score and writes it to `localStorage` when a new best score is reached.
- `bestStorageKey = "snake-best-score"`
  The local storage key used to preserve the best score after page refreshes.

## 7. Game State Control

The project maintains several key state variables:

- `isRunning`
  Whether the game is currently running.
- `isPaused`
  Whether the game is currently paused.
- `gameLoop`
  The timer handle used to control the game loop.

Related logic:

- `startGame()`
  Starts the game loop and changes the state to "running."
- `resetGame(autoStart = false)`
  Resets the game, with an option to start automatically.
- `togglePause()`
  Switches between paused and resumed.
- `gameOver()`
  Stops the timer and updates the status text when the game ends.

## 8. User Interaction

The game supports both keyboard and button controls.

### Keyboard Controls

- `Arrow keys` or `WASD`
  Control the snake's movement direction.
- `Space`
  Pause or resume the game.

Related logic:

- `document.addEventListener("keydown", ...)`
  Listens for all keyboard input in one place.
- `setDirection(x, y)`
  Updates the snake's next movement direction and prevents direct reversal.

"No direct reverse movement" is one of the core Snake rules, preventing the head from instantly turning back into its own body.

### Button Controls

- `Start Game`
  Starts the game when clicked.
- `Restart`
  Resets the game and immediately starts a new round.

## 9. Collision Detection

Each movement checks for two failure conditions:

- Hitting the wall
  The snake head moves beyond the board boundary.
- Hitting itself
  The new head position overlaps with any part of the snake's body.

If either condition is triggered, `gameOver()` runs and the current game ends.

## 10. Styling Highlights

In addition to the gameplay itself, the project includes some basic visual polish:

- A dark background with green and cyan highlights
- Radial gradients used to build atmosphere
- Rounded corners, shadows, and semi-transparent effects for the board and info panel
- A glowing effect on the snake head and food to improve feedback

## Topics This Project Helps You Learn

This project is a good fit for practicing the following frontend basics:

- HTML page structure
- CSS Grid layout
- Basic Tailwind CSS usage
- JavaScript timers with `setInterval`
- Batch creation and updating of DOM elements
- Keyboard event listeners
- Local storage with `localStorage`
- Basic state management and game loop design

## Possible Extensions

If you want to keep improving the project, here are a few ideas:

- Difficulty options, such as increasing speed over time
- A countdown before the game starts
- Touch controls for mobile devices
- Sound effects and food-eating animations
- A wall-pass mode
- A leaderboard or more historical records

## Summary

This is a small but complete frontend practice project with a clear structure and full gameplay functionality. With only a few files, it implements a fully playable Snake game and is well-suited for learning the complete frontend workflow of page structure, styling, interaction logic, and state updates.
