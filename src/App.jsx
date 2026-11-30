import { useState } from "react";
import {
  LADDERS,
  SNAKES,
  generateSerpentineBoard,
  formatPositionDisplay,
  calculateNextPosition,
} from "./logic";
import "./App.css";

// The board only needs to be created once, separate from the components, because the sequence remains the same.
const BOARD_SQUARES = generateSerpentineBoard();

export default function App() {
  const [position, setPosition] = useState(1);
  const [inputValue, setInputValue] = useState("");
  const [message, setMessage] = useState("Enter a number from 1 to 6 and click Move.");
  const [isError, setIsError] = useState(false);

  const handleMove = (e) => {
    e.preventDefault(); // Prevent the page from reloading when a form is submitted

    const trimmed = inputValue.trim();

    // Validation: accepts only integers from 1 to 6
    if (!/^[1-6]$/.test(trimmed)) {
      setIsError(true);
      setMessage("Invalid input. Please enter a whole number between 1 and 6.");
      return;
    }

    const steps = Number(trimmed);
    const { nextPosition, eventMessage } = calculateNextPosition(position, steps);

    setIsError(false);
    setPosition(nextPosition);
    setMessage(eventMessage);
    setInputValue(""); // Clear the input after proceeding
  };

  const handleReset = () => {
    setPosition(1);
    setInputValue("");
    setIsError(false);
    setMessage("Game reset. Enter a number from 1 to 6 and click Move.");
  };

  return (
    <main className="container">
      <h1>Snakes and Ladders</h1>

      {/* board 10x10 */}
      <div className="board" role="grid" aria-label="Snakes and Ladders Board">
        {BOARD_SQUARES.map((square) => {
          const isPlayerHere = square === position;
          const ladderDestination = LADDERS.get(square);
          const snakeDestination = SNAKES.get(square);

          return (
            <div
              key={square}
              className={`square ${isPlayerHere ? "square-active" : ""}`}
            >
              <span className="square-number">{square}</span>

              {/* The destination of the stairs is displayed in green text. */}
              {ladderDestination !== undefined && (
                <span className="ladder-text">{ladderDestination}</span>
              )}

              {/* The snake's destination is displayed in red text. */}
              {snakeDestination !== undefined && (
                <span className="snake-text">{snakeDestination}</span>
              )}

              {/* Player piece marker */}
              {isPlayerHere && <span className="pawn">P1</span>}
            </div>
          );
        })}
      </div>

      {/* input control and move button */}
      <form className="controls" onSubmit={handleMove}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="1 - 6"
          aria-label="Number of steps (1 to 6)"
          disabled={position === 100}
        />
        <button type="submit" disabled={position === 100}>
          Move
        </button>
        <button type="button" className="reset-btn" onClick={handleReset}>
          Reset
        </button>
      </form>

      {/* Text Position Below the Board (Point 6) */}
      <div className="status-panel">
        <p className="position-display">
          Current Position: <strong>{formatPositionDisplay(position)}</strong>
        </p>
        <p className={isError ? "feedback-error" : "feedback-info"}>{message}</p>
      </div>
    </main>
  );
}