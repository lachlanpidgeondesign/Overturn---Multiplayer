// Curated fallback pool of pre-vetted 6x6 letter grids.
//
// Every grid here has been verified to be "fillable": each of the 36 cells
// belongs to at least one valid, playable word, and the board as a whole is
// rich in words. The runtime generator (`boardGenerator.ts`) weaves fresh
// boards on the fly, but if it ever fails to produce a valid board within its
// attempt budget it falls back to picking one of these.
//
// New entries can be produced with the generator itself (see the verification
// script referenced in the project notes) so they are guaranteed to pass the
// same checks as generated boards.

export type LetterGrid = string[][];

export const BOARD_POOL: LetterGrid[] = [
  // The original hand-tuned launch board.
  [
    ["S", "T", "A", "R", "E", "D"],
    ["P", "A", "T", "H", "S", "I"],
    ["E", "C", "H", "O", "E", "S"],
    ["L", "I", "N", "E", "S", "T"],
    ["L", "O", "V", "E", "R", "S"],
    ["S", "E", "E", "D", "E", "D"],
  ],
  // Generated + verified boards (every cell covered by a valid word, word-rich).
  [
    ["D", "O", "S", "P", "O", "D"],
    ["T", "C", "E", "A", "L", "W"],
    ["S", "S", "I", "P", "L", "I"],
    ["A", "E", "D", "S", "A", "N"],
    ["P", "E", "E", "A", "D", "U"],
    ["D", "E", "T", "D", "C", "E"],
  ],
  [
    ["D", "E", "R", "L", "A", "P"],
    ["D", "E", "L", "R", "O", "E"],
    ["F", "I", "D", "T", "N", "O"],
    ["G", "E", "A", "C", "L", "A"],
    ["R", "N", "A", "D", "H", "D"],
    ["A", "G", "T", "E", "E", "S"],
  ],
  [
    ["L", "R", "D", "I", "O", "R"],
    ["E", "A", "N", "E", "G", "U"],
    ["D", "T", "R", "M", "H", "L"],
    ["S", "E", "I", "E", "E", "V"],
    ["M", "R", "A", "B", "B", "G"],
    ["P", "E", "D", "T", "S", "E"],
  ],
  [
    ["P", "L", "I", "C", "E", "S"],
    ["E", "O", "A", "A", "B", "S"],
    ["H", "T", "K", "O", "M", "S"],
    ["E", "O", "I", "T", "I", "E"],
    ["R", "N", "T", "I", "K", "R"],
    ["A", "G", "L", "N", "G", "O"],
  ],
  [
    ["T", "U", "E", "R", "N", "E"],
    ["T", "S", "A", "O", "E", "H"],
    ["I", "S", "B", "E", "E", "S"],
    ["C", "E", "S", "L", "G", "D"],
    ["L", "I", "F", "E", "E", "T"],
    ["Y", "H", "S", "F", "U", "R"],
  ],
  [
    ["L", "O", "E", "I", "G", "S"],
    ["C", "A", "D", "S", "N", "M"],
    ["G", "S", "D", "S", "T", "U"],
    ["H", "N", "I", "Y", "U", "O"],
    ["S", "B", "E", "O", "L", "P"],
    ["U", "A", "C", "O", "E", "S"],
  ],
  [
    ["D", "E", "A", "C", "H", "R"],
    ["E", "C", "K", "I", "C", "A"],
    ["G", "W", "N", "A", "E", "O"],
    ["N", "A", "G", "L", "M", "S"],
    ["I", "I", "L", "A", "A", "A"],
    ["P", "C", "T", "K", "N", "R"],
  ],
  [
    ["S", "N", "N", "U", "T", "U"],
    ["T", "A", "E", "E", "M", "H"],
    ["B", "H", "T", "A", "D", "G"],
    ["C", "A", "N", "E", "T", "I"],
    ["O", "I", "O", "M", "T", "E"],
    ["N", "T", "S", "U", "R", "H"],
  ],
  [
    ["B", "D", "P", "O", "S", "A"],
    ["E", "G", "S", "T", "E", "I"],
    ["E", "D", "E", "I", "D", "R"],
    ["M", "S", "L", "R", "E", "E"],
    ["M", "L", "I", "A", "D", "B"],
    ["A", "E", "D", "B", "V", "E"],
  ],
  [
    ["T", "H", "G", "I", "E", "S"],
    ["I", "E", "C", "T", "T", "R"],
    ["R", "K", "C", "E", "S", "P"],
    ["A", "S", "N", "C", "N", "E"],
    ["E", "N", "T", "A", "E", "L"],
    ["C", "E", "E", "R", "A", "C"],
  ],
  [
    ["S", "T", "R", "I", "F", "S"],
    ["S", "E", "D", "O", "M", "N"],
    ["I", "G", "G", "O", "N", "E"],
    ["O", "D", "A", "E", "K", "U"],
    ["E", "R", "I", "D", "N", "I"],
    ["D", "R", "E", "T", "K", "A"],
  ],
  [
    ["E", "T", "O", "N", "E", "O"],
    ["A", "S", "G", "P", "G", "G"],
    ["L", "A", "H", "U", "T", "A"],
    ["I", "G", "B", "O", "T", "C"],
    ["E", "S", "A", "B", "E", "H"],
    ["E", "R", "T", "A", "S", "R"],
  ],
];
