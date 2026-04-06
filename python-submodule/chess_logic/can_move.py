# chess_logic/can_move.py
from .is_path_clear import is_path_clear

def can_move(piece_type, color, from_sq, to_sq, board):
    fr, fc = int(from_sq[0]), int(from_sq[1])
    tr, tc = int(to_sq[0]),   int(to_sq[1])

    row_diff = tr - fr
    col_diff = tc - fc
    abs_row  = abs(row_diff)
    abs_col  = abs(col_diff)

    # color is 'W' or 'B'
    color_diff = -1 if color == 'W' else 1
    start_row  =  6 if color == 'W' else 1

    # ── Pawn ─────────────────────────────────────────────────
    if piece_type == 'P':
        # Forward one square
        if row_diff == color_diff and col_diff == 0:
            return board[tr][tc] is None

        # Forward two squares from starting row
        if row_diff == 2 * color_diff and col_diff == 0 and fr == start_row:
            middle_row = fr + color_diff
            return board[middle_row][fc] is None and board[tr][tc] is None

        # Diagonal capture
        if row_diff == color_diff and abs_col == 1:
            dest = board[tr][tc]
            return dest is not None and dest[0] != color

        return False

    # ── Rook ─────────────────────────────────────────────────
    if piece_type == 'R':
        if row_diff != 0 and col_diff != 0:
            return False
        return is_path_clear(board, from_sq, to_sq)

    # ── Bishop ───────────────────────────────────────────────
    if piece_type == 'B':
        if abs_row != abs_col:
            return False
        return is_path_clear(board, from_sq, to_sq)

    # ── Queen ────────────────────────────────────────────────
    if piece_type == 'Q':
        is_straight = row_diff == 0 or col_diff == 0
        is_diagonal = abs_row == abs_col
        if not is_straight and not is_diagonal:
            return False
        return is_path_clear(board, from_sq, to_sq)

    # ── Knight ───────────────────────────────────────────────
    if piece_type == 'N':
        return (abs_row == 2 and abs_col == 1) or (abs_row == 1 and abs_col == 2)

    # ── King ─────────────────────────────────────────────────
    if piece_type == 'K':
        return abs_row <= 1 and abs_col <= 1 and (abs_row + abs_col > 0)

    return False