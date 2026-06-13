# ♟ Chess Game by Shehar Bano

A fully functional two-player browser chess game built with vanilla HTML, CSS, and JavaScript. Features a sleek dark-themed UI with animated score panels, captured piece tracking, advantage bars, castling support, and a winner popup, all without any external game libraries.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Gameplay Instructions](#gameplay-instructions)
- [Game Rules Implemented](#game-rules-implemented)
- [Technical Architecture](#technical-architecture)
- [UI & Design](#ui--design)
- [Known Limitations](#known-limitations)
- [Future Improvements](#future-improvements)

---

## Overview

This is a local two-player chess game that runs entirely in the browser, no server, no frameworks, no build tools required. Player 1 controls the **White** pieces and Player 2 controls the **Black** pieces, taking turns on the same device. The game tracks scores based on captured piece values, displays a live advantage bar, and triggers a victory popup when a king is captured.

---

## Features

- **Full two-player local chess** - alternating turns on one screen
- **Legal move highlighting** - valid moves glow green with a neon animation when a piece is selected
- **Piece capture system** - captured pieces are displayed on the capturing player's panel with icons
- **Score tracking** - points awarded per capture (Pawn=1, Knight=3, Bishop=3, Rook=5, Queen=9)
- **Advantage bars** - visual progress bars show each player's material advantage
- **Castling support** - kingside castling for both White and Black
- **Active turn indicator** - "YOUR TURN" badge highlights the current player's panel
- **Winner popup** - animated overlay appears when a king is captured, showing final scores
- **Play Again** - full board and score reset without page reload
- **Right-click disabled** - context menu suppressed on the board for clean UX

---

## Project Structure

```
chess-game/
│
├── index.html       # Game layout ; board, score panels, winner popup overlay
├── style.css        # All styling ; dark theme, board, panels, animations, popup
└── script.js        # Game logic ; piece movement, rules, score tracking, UI updates
```

---

## Getting Started

No installation or build step needed. Just open the game in any modern browser.

### Option 1 — Direct Open

```
Double-click index.html
```

Or right-click → Open With → your browser of choice (Chrome, Firefox, Edge, Safari).

### Option 2 — Local Server (recommended for avoiding any browser file restrictions)

Using Python:
```bash
# Python 3
python -m http.server 8000

# Then visit:
http://localhost:8000
```

Using Node.js:
```bash
npx serve .
```

### Requirements

- Any modern browser (Chrome 90+, Firefox 88+, Edge 90+, Safari 14+)
- jQuery 3.2.1 - loaded via CDN (internet connection required on first load)
- No other dependencies

---

## Gameplay Instructions

1. **Starting the game** - White always moves first. The active player's panel shows the "YOUR TURN" badge.
2. **Selecting a piece** - Click any of your pieces. Valid destination squares highlight in green.
3. **Moving** - Click a highlighted square to move your piece there.
4. **Capturing** - Click a highlighted enemy piece square to capture it. The captured piece icon appears in your panel.
5. **Switching selection** - Click a different friendly piece to reselect without making a move.
6. **Castling** - Move your king two squares toward the rook (kingside only) if neither piece has moved yet and the squares between them are empty.
7. **Winning** - Capture the opponent's king. A victory popup appears showing the winner and final scores.
8. **Restarting** - Click **Play Again** in the popup to fully reset the board and scores.

---

## Game Rules Implemented

| Rule | Status |
|---|---|
| Standard piece movement (all 6 piece types) | ✅ |
| Turn alternation (White → Black → White) | ✅ |
| Capturing enemy pieces | ✅ |
| Pawn forward move (1 or 2 squares on first move) | ✅ |
| Pawn diagonal capture only | ✅ |
| Pawn blocked by piece in front | ✅ |
| Knight L-shape jump | ✅ |
| Sliding pieces blocked by intervening pieces | ✅ |
| Friendly fire prevention (can't capture own pieces) | ✅ |
| Kingside castling | ✅ |
| King capture = game over | ✅ |
| Check detection | ❌ (not implemented) |
| Checkmate / stalemate detection | ❌ (not implemented) |
| En passant | ❌ (not implemented) |
| Queenside castling | ❌ (not implemented) |
| Pawn promotion | ❌ (not implemented) |

---

## Technical Architecture

### `script.js`

The entire game state lives in a single `main` object with two keys:

#### `main.variables`
Holds the live game state:
- `turn` - `'w'` or `'b'`, whose turn it currently is
- `selectedpiece` - the cell ID of the currently selected piece (e.g. `'5_1'`)
- `highlighted` - array of cell IDs currently highlighted as valid moves
- `pieces` - object of all 32 pieces, each with: `position`, `img` (HTML entity), `captured`, `moved`, `type`

#### `main.methods`
All game logic is encapsulated here:

| Method | Purpose |
|---|---|
| `gamesetup()` | Resets the DOM board and places all pieces at starting positions |
| `moveoptions(piece)` | Calculates and highlights valid moves for the selected piece |
| `options(start, coords, type)` | Filters raw coordinates for kings, knights, and pawns |
| `w_options(pos, coords)` | Sliding piece moves for White (stops at walls or pieces) |
| `b_options(pos, coords)` | Sliding piece moves for Black |
| `move(target)` | Moves a piece to an empty square |
| `capture(target)` | Moves a piece onto an enemy square, marks enemy as captured, updates scores |
| `endturn()` | Clears highlights, switches turn, updates turn indicator |
| `togglehighlight(options)` | Adds/removes `.green` highlight classes on cells |

#### Score System (top-level functions)
- `updateScores(capturedPieceName)` — adds piece value to the capturing player's score, updates score display and advantage bars with animation
- `setActiveTurn(turn)` - toggles the `.active-turn` class between panels
- `showWinner(winner)` - populates and shows the winner overlay
- `spawnConfetti()` - generates 50 animated confetti particles in theme colors
- `restartGame()` - resets all state and re-runs `gamesetup()`

### Board Coordinate System

Cells are identified by `x_y` IDs where:
- `x` = column 1–8 (a–h, left to right)
- `y` = row 1–8 (bottom to top, White starts at rows 1–2, Black at rows 7–8)

So `5_1` is White's king starting square (e1), and `5_8` is Black's king starting square (e8).

### Piece Naming Convention

All pieces follow the pattern `{color}_{type}{number}`:
- `w_king`, `b_queen`, `w_pawn1` through `w_pawn8`, etc.
- Color prefix `w` or `b` is used throughout to determine ownership and valid moves

---

## UI & Design

| Element | Design Detail |
|---|---|
| Background | Deep navy `#1a1a2e` |
| Score panels | Blue gradient with cyan border glow (`rgba(7, 247, 255, 0.72)`) |
| Board squares | Classic `#f0d9b5` (light) and `#b58863` (dark) with rounded corners |
| Highlighted moves | Neon green with pulsing glow animation |
| Piece hover | Blue lift effect with shadow and slight translate |
| Active turn badge | Soft green pill label |
| Score values | Gold `#e2b96f` / `#f1b341` for White, pink `#fa09ea` for Black |
| Advantage bar | Gradient fill, width transitions smoothly on each capture |
| Winner popup | Dark navy overlay with cyan border, floating king icon, gold "Wins the Game" subtitle |
| Confetti | 50 particles in cyan, gold, blue, purple, white — fall animation on game end |

---

## Known Limitations

- **Single device only** - both players share one screen; no network/online multiplayer
- **No check/checkmate** - the game ends only when a king is physically captured, not when it is in check
- **Kingside castling only** - queenside castling is not implemented
- **No pawn promotion** - pawns reaching the back rank remain pawns
- **No en passant** - the special pawn capture rule is not included
- **No move history or undo** - once a move is made it cannot be reversed
- **jQuery dependency** - requires CDN access for jQuery 3.2.1 on first load

---

## Future Improvements

- [ ] Check and checkmate detection with visual warning
- [ ] Stalemate and draw conditions
- [ ] Pawn promotion dialog (choose Queen, Rook, Bishop, or Knight)
- [ ] En passant capture
- [ ] Queenside castling
- [ ] Move history / notation log (PGN format)
- [ ] Undo last move
- [ ] Board flip for Black's perspective
- [ ] Sound effects on move, capture, and check
- [ ] Timer / chess clock per player
- [ ] AI opponent (minimax with alpha-beta pruning)
- [ ] Online multiplayer via WebSocket
- [ ] Mobile touch support optimization
- [ ] Remove jQuery dependency (pure vanilla JS)

---

## Developed By

Shehar Bano (✿◡‿◡)

---

## License

This project is open for personal and educational use. Feel free to fork, modify, and extend it.