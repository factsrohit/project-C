# chess_logic/is_king_in_check.py
from .can_move import can_move

def is_king_in_check(board, color):
    king_row, king_col = -1, -1

    # Find the king
    for r in range(8):
        for c in range(8):
            if board[r][c] == color + 'K':
                king_row, king_col = r, c
                break
        if king_row != -1:
            break  # found — stop outer loop too

    if king_row == -1:
        return False  # king not found

    enemy_color = 'B' if color == 'W' else 'W'

    # Check if any enemy piece can reach the king
    for r in range(8):
        for c in range(8):
            piece = board[r][c]
            if piece and piece[0] == enemy_color:
                if can_move(piece[1], piece[0], [r, c], [king_row, king_col], board):
                    return True

    return False