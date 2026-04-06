# chess_logic/get_game_status.py
from .get_all_legal_moves import get_all_legal_moves
from .is_king_in_check    import is_king_in_check

def get_game_status(game):
    color = 'W' if game['turn'] == 'white' else 'B'
    moves = get_all_legal_moves(game)

    if len(moves) > 0:
        return 'playing'

    in_check = is_king_in_check(game['board'], color)
    if in_check:
        return 'checkmate'
    return 'stalemate'