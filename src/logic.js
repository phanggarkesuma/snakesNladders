// 4. list of ladders (from < to) and snakes (from > to) from the question
export const LADDERS = new Map([
  [2, 38],
  [7, 14],
  [8, 31],
  [15, 26],
  [28, 84],
]);

export const SNAKES = new Map([
  [16, 6],
  [40, 11],
  [62, 19],
  [64, 60],
  [99, 80],
]);

// 1. create 100 zig-zag square (serpentine)
// first 1 at the corner of bottom left, square number 100 at the corner of upper left
export function generateSerpentineBoard() {
  const squares = [];

  // row 0 = row in upper, row 9 = row in bottom
  for (let row = 0; row < 10; row++) {
    const rowFromBottom = 9 - row; // 0 for the bottom, 9 for upper
    const isEvenRowFromBottom = rowFromBottom % 2 === 0;

    for (let col = 0; col < 10; col++) {
      const squareNumber = isEvenRowFromBottom
        ? rowFromBottom * 10 + col + 1       // left to right (1..10, 21..30, dst.)
        : rowFromBottom * 10 + (10 - col);   // right to left (20..11, 100..91, dst.)

      squares.push(squareNumber);
    }
  }

  return squares;
}

// 6.e. changes position number become a text
const DIVISIBILITY_RULES = [
  { divisor: 3, label: "foo" },
  { divisor: 4, label: "baz" },
  { divisor: 5, label: "bar" },
  { divisor: 7, label: "jazz" },
  { divisor: 9, label: "huzz" },
];

export function formatPositionDisplay(position) {
  let result = "";

  for (const rule of DIVISIBILITY_RULES) {
    if (position % rule.divisor === 0) {
      result += rule.label;
    }
  }

  // If it is not divisible by any of the numbers above, return the number
  return result === "" ? String(position) : result;
}

// Calculate the final position after moving, and check for snakes/ladders
export function calculateNextPosition(currentPosition, steps) {
  const target = currentPosition + steps;

  // If it exceeds 100, the piece does not move (must match to win)
  if (target > 100) {
    return {
      nextPosition: currentPosition,
      eventMessage: `Rolled ${steps}, which exceeds 100. Stayed at ${currentPosition}.`,
    };
  }

  // Check whether it lands at the foot of the stairs
  if (LADDERS.has(target)) {
    const destination = LADDERS.get(target);
    return {
      nextPosition: destination,
      eventMessage: `Moved to ${target} and climbed a ladder to ${destination}!`,
    };
  }

  // Check if it lands on the snake's head
  if (SNAKES.has(target)) {
    const destination = SNAKES.get(target);
    return {
      nextPosition: destination,
      eventMessage: `Moved to ${target} and bitten by a snake down to ${destination}!`,
    };
  }

  // plain box
  return {
    nextPosition: target,
    eventMessage:
      target === 100
        ? "Congratulations! You reached square 100!"
        : `Moved forward ${steps} step(s) to ${target}.`,
  };
}