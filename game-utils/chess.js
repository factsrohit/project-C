function createInitialBoard() {
  const board = [
    ['BR', 'BN', 'BB', 'BQ', 'BK', 'BB', 'BN', 'BR'],
    ['BP', 'BP', 'BP', 'BP', 'BP', 'BP', 'BP', 'BP'],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    ['WP', 'WP', 'WP', 'WP', 'WP', 'WP', 'WP', 'WP'],
    ['WR', 'WN', 'WB', 'WQ', 'WK', 'WB', 'WN', 'WR'],
  ]
  return board;
}
function generateId(player1) {
  return `${Math.floor(Date.now() / 1000)}${player1}`
}
function createGame(player1) {
  return {
    id: generateId(player1),
    board: createInitialBoard(),
    turn: 'white',
    players: {
      white: null,
      black: null,
    },
    status: 'waiting',       // 'waiting' | 'playing' | 'finished'
    winner: null,
  };
}

function isPlayersTurn(game, playerId) {
  return game.players[game.turn] === playerId;
}

function isLegalMove(game, from, to) {
  const [fr, fc] = from.map(Number); // from row, from col
  const [tr, tc] = to.map(Number);

  const piece = game.board[fr][fc];
  if (!piece) return { legal: false, reason: 'No piece there' };

  const color = piece[0] === 'W' ? 'white' : 'black';
  if (color !== game.turn) return { legal: false, reason: 'Not your piece' };

  // Check destination isn't occupied by own piece
  const dest = game.board[tr][tc];
  if (dest && dest[0] === piece[0]) return { legal: false, reason: 'Blocked by own piece' };

  // ── Check movement rules per piece type ──
  const type = piece[1];
  if (!canMove(type, color, from, to, game.board)) {
    return { legal: false, reason: 'Illegal move for this piece' };
  }

  /* check if move puts king in check */
  const testBoard = applyMoveToBoard(game.board, from, to);
  if (isKingInCheck(testBoard, piece[0])) {
    return { legal: false, reason: 'Move leaves your king in check' };
  }

  return { legal: true };
}


function canMove(type, color, from, to, board) {
  const [fr, fc] = from.map(Number);
  const [tr, tc] = to.map(Number);

  const rowDiff = tr - fr;   // positive = moving down the board
  const colDiff = tc - fc;   // positive = moving right
  const absRow = Math.abs(rowDiff);
  const absCol = Math.abs(colDiff);

  // color_diff: white moves "up" the board (negative row), black moves "down"
  const color_diff = color[0].toUpperCase() === 'W' ? -1 : 1;

  switch (type) {

    case 'P': {
      // ── Forward one square ──────────────────────────────
      // rowDiff must equal color_diff (one step in the right direction)
      // colDiff must be 0 (straight ahead)
      // destination must be empty (pawns can't capture forward)
      if (rowDiff === color_diff && colDiff === 0) {
        return board[tr][tc] === null;
      }

      // ── Forward two squares (first move only) ───────────
      // Row must be the pawn's starting row (row 6 for white, row 1 for black)
      const startRow = color === 'white' ? 6 : 1;
      if (rowDiff === 2 * color_diff && colDiff === 0 && parseInt(fr) === startRow) {
        // Both the square in front AND the destination must be empty
        const middleRow = fr + color_diff;
        return board[middleRow][fc] === null && board[tr][tc] === null;
      }

      // ── Diagonal capture ────────────────────────────────
      // One step forward diagonally, and destination has an enemy piece
      if (rowDiff === color_diff && absCol === 1) {
        const dest = board[tr][tc];
        return dest !== null && dest[0] !== color[0]; // enemy piece is there
      }

      return false;
    }

    case 'R': {
      // Rooks move in straight lines: either rowDiff or colDiff must be 0
      if (rowDiff !== 0 && colDiff !== 0) return false;
      return isPathClear(board, from, to);
    }

    case 'B': {
      // Bishops move diagonally: absRow must equal absCol
      if (absRow !== absCol) return false;
      return isPathClear(board, from, to);
    }

    case 'Q': {
      // Queen = rook + bishop combined
      const isStraight = rowDiff === 0 || colDiff === 0;
      const isDiagonal = absRow === absCol;
      if (!isStraight && !isDiagonal) return false;
      return isPathClear(board, from, to);
    }

    case 'N': {
      // Knights move in an L-shape: (2,1) or (1,2) in any direction
      // The ONLY piece that can jump over others — no path check needed
      return (absRow === 2 && absCol === 1) || (absRow === 1 && absCol === 2);
    }

    case 'K': {
      // King moves one square in any direction
      // absRow and absCol are both at most 1, and they can't both be 0
      return absRow <= 1 && absCol <= 1 && (absRow + absCol > 0);
    }
  }

  return false;
}

function isPathClear(board, from, to) {
  const [fr, fc] = from.map(Number);
  const [tr, tc] = to.map(Number);
  if (
    fr < 0 || fr >= 8 ||
    tr < 0 || tr >= 8 ||
    fc < 0 || fc >= 8 ||
    tc < 0 || tc >= 8
  ) {
    return false;
  }

  // Work out which direction we're stepping (+1, -1, or 0 per axis)
  const rowStep = tr === fr ? 0 : (tr > fr ? 1 : -1);
  const colStep = tc === fc ? 0 : (tc > fc ? 1 : -1);

  // Walk from just after the start to just before the destination
  let r = fr + rowStep;
  let c = fc + colStep;

  while (r !== tr || c !== tc) {
    if (board[r][c] !== null) return false; // something is blocking the path
    r += rowStep;
    c += colStep;
  }

  return true; // path is clear
}

function applyMoveToBoard(board, from, to) {
  // Deep copy the board
  const newBoard = board.map(row => [...row]);
  const [fr, fc] = from.map(Number);
  const [tr, tc] = to.map(Number);
  newBoard[tr][tc] = newBoard[fr][fc];
  newBoard[fr][fc] = null;
  return newBoard;
}

function applyMove(game, from, to) {
  const newBoard = applyMoveToBoard(game.board, from, to);
  const newTurn = game.turn === 'white' ? 'black' : 'white';
  const newGame = {
    ...game,
    board: newBoard,
    turn: newTurn,
  };

  return { game: newGame };
}

function promote(game, at, to) {
  const [r, c] = at.map(Number);
  const piece = game.board[r][c];

  if (!piece || piece[1] !== "P") return { success: false, game: game };

  const color = piece[0];

  const promotionRow = color === 'W' ? 0 : 7;
  if (r !== promotionRow) return { success: false, game: game };

  const validPieces = ['Q', 'R', 'B', 'N'];
  if (!validPieces.includes(to)) return { success: false, game: game };

  const newGame = {
    ...game,
    board: game.board.map(row => [...row])
  };

  newGame.board[r][c] = piece[0] + to;
  return { success: true, game: newGame };
}

function isKingInCheck(board, color) {
  let kingRow = -1, kingCol = -1;
  for (let c = 0; c < 8; c++) {
    for (let r = 0; r < 8; r++) {
      if (board[r][c] === color+ 'K') {
        kingRow = r;
        kingCol = c;
        break;
      }
    };
  }
  /*console.log(`${color} , king at ${kingRow}row ${kingCol}column `);*/
  if (kingRow === -1) return false; //king not found? how is that possible?

  const enemyColor = color === 'W' ? 'B' : 'W';

  for (let c = 0; c < 8; c++) {
    for (let r = 0; r < 8; r++) {
      const piece = board[r][c];
      if (piece && piece[0] === enemyColor) {

        if (canMove(piece[1], piece[0], [r, c], [kingRow, kingCol], board)) {

          return true; // king is in check

        }
      }
    }
  }
  return false;
}

function getAllLegalMoves(game) {
  const legalMoves = [];
  const color = game.turn === 'white' ? 'W' : 'B';
  for (let fr = 0; fr < 8; fr++) {
    for (let fc = 0; fc < 8; fc++) {
      const piece = game.board[fr][fc];
      if (!piece || piece[0] !== color) continue;

      for (let tr = 0; tr < 8; tr++) {
        for (let tc = 0; tc < 8; tc++) {
          if (fr === tr && fc === tc) continue;

          // Does this piece's movement rules allow this?
          if (!canMove(piece[1], piece[0], [fr, fc], [tr, tc], game.board)) continue;

          // Destination can't be occupied by own piece
          const dest = game.board[tr][tc];
          if (dest && dest[0] === color) continue;

          // Simulate the move — would it leave our king in check?
          const testBoard = applyMoveToBoard(game.board, [fr, fc], [tr, tc]);
          if (isKingInCheck(testBoard, color)) continue; // illegal — exposes king

          legalMoves.push({ from: [fr, fc], to: [tr, tc] });
        }
      }
    }
  }

  return legalMoves;
}

function getGameStatus(game) {
  const color = game.turn === 'white' ? 'W' : 'B';
  const moves = getAllLegalMoves(game);
  if (moves.length > 0) {
    return 'playing'; //still has legal moves
  }

  const inCheck = isKingInCheck(game.board, color);
  if (inCheck) {
    return 'checkmate';
  }
  return 'stalemate';
}

module.exports = { createGame, isLegalMove, canMove, applyMove, isPlayersTurn, promote, getGameStatus };