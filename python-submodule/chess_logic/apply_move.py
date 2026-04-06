# chess_logic/apply_move.py
from .apply_move_to_board import apply_move_to_board

def apply_move(game, from_sq, to_sq):
    new_board = apply_move_to_board(game['board'], from_sq, to_sq)
    new_turn  = 'black' if game['turn'] == 'white' else 'white'

    new_game = {
        **game,           # spread all existing fields
        'board': new_board,
        'turn':  new_turn,
    }

    return new_game