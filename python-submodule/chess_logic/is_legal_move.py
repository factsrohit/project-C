# chess_logic/is_legal_move.py
from .can_move            import can_move
from .apply_move_to_board import apply_move_to_board
from .is_king_in_check    import is_king_in_check

def is_legal_move(game, from_sq, to_sq):
    fr, fc = int(from_sq[0]), int(from_sq[1])
    tr, tc = int(to_sq[0]),   int(to_sq[1])

    piece = game['board'][fr][fc]
    if not piece:
        return { 'legal': False, 'reason': 'No piece there' }

    color = piece[0]  # 'W' or 'B' — use directly, no need to convert to 'white'/'black'
    turn  = 'W' if game['turn'] == 'white' else 'B'
    if color != turn:
        return { 'legal': False, 'reason': 'Not your piece' }

    dest = game['board'][tr][tc]
    if dest and dest[0] == color:
        return { 'legal': False, 'reason': 'Blocked by own piece' }

    piece_type = piece[1]
    if not can_move(piece_type, color, from_sq, to_sq, game['board']):
        return { 'legal': False, 'reason': 'Illegal move for this piece' }

    test_board = apply_move_to_board(game['board'], from_sq, to_sq)
    if is_king_in_check(test_board, color):
        return { 'legal': False, 'reason': 'Move leaves your king in check' }

    return { 'legal': True }