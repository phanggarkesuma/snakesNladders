# Snakes and Ladders Engine (React)

A single-player **Snakes and Ladders** game engine built with **React** and **Vite**, focusing on clean functional logic, accurate board state transitions, and strict adherence to all game specifications.

---

## Features & Specifications Implemented

- **Serpentine 10x10 Board Layout:** Dynamically generated 100-square grid starting at square `1` (bottom-left corner) and ascending in alternating directions up to square `100` (top-left corner).
- **Single-Player State Tracking:** Highlights the player's current square on the board (`P1`) and updates automatically upon each valid move.
- **Snakes & Ladders Teleportation:**
  - **Ladders** (`[2→38]`, `[7→14]`, `[8→31]`, `[15→26]`, `[28→84]`): Display their destination square in **green** text on the source square and advance the player upward upon landing.
  - **Snakes** (`[16→6]`, `[40→11]`, `[62→19]`, `[64→60]`, `[99→80]`): Display their destination square in **red** text on the source square and move the player downward upon landing.
- **Controlled Movement Input:** Accepts integer inputs from `1` to `6` via a text box and advances the pawn when clicking **Move**, enforcing input validation and exact-roll rules near square `100`.
- **Divisibility-Based Position Display:** Displays the current square index below the board, replacing it with concatenated labels whenever the position is divisible by the configured divisors:
  - `3` → `foo`
  - `4` → `baz`
  - `5` → `bar`
  - `7` → `jazz`
  - `9` → `huzz`
  - *(e.g., `15` displays `foobar`, `12` displays `foobaz`, `36` displays `foobazhuzz`, while non-multiples such as `2` display `2`.)*

---

## Tech Stack

- **React** (Functional Components & `useState` Hook)
- **Vite** (Development server & build tool)
- **Vanilla JavaScript & CSS** (Modular game logic separated from UI rendering)

---

## Project Structure

```text
snakes-and-ladders/
├── index.html
├── package.json
├── README.md
└── src/
    ├── logic.js   # Core rules: board generation, snakes/ladders mapping, movement, divisibility formatter
    ├── App.jsx        # UI components, input validation, and board rendering
    ├── App.css        # 10x10 grid styling and visual indicators
    └── main.jsx       # React entry point
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** (included with Node.js)

### Installation & Running Locally

1. Extract the submitted ZIP archive and navigate into the project directory:
   ```bash
   cd snakes-and-ladders
   ```
2. Install the required dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Open the local URL shown in your terminal (typically `http://localhost:5173`) in your web browser.

---

## How to Play & Test

1. The player starts at square **1** (bottom-left).
2. Enter a whole number between **1** and **6** in the input box and click **Move** (or press `Enter`).
3. Observe the pawn move forward, automatically traverse any snake or ladder at the landing square, and update the formatted position text below the board.
4. Click **Reset** at any time to restart the game from square `1`.

---

## AI Usage Disclosure

In accordance with the assessment guidelines regarding transparency, I used an AI assistant (**Gemini**) as a learning and development aid while completing this assignment. Specifically, AI support was used for:

- Clarifying the problem requirements and edge cases (such as exact-roll behavior near square `100` and combined divisibility rules).
- Understanding React state management (`useState`) and how to separate pure game logic from UI components.
- Generating initial boilerplate and code structure, which I then assembled, reviewed, tested across multiple game scenarios, and verified myself to ensure full compliance with every requirement.
