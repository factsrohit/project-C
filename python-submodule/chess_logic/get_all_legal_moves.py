# chess_logic/get_all_legal_moves.py
from .can_move            import can_move
from .apply_move_to_board import apply_move_to_board
from .is_king_in_check    import is_king_in_check

def get_all_legal_moves(game):
    legal_moves = []
    color = 'W' if game['turn'] == 'white' else 'B'

    for fr in range(8):
        for fc in range(8):
            piece = game['board'][fr][fc]
            if not piece or piece[0] != color:
                continue

            for tr in range(8):
                for tc in range(8):
                    if fr == tr and fc == tc:
                        continue

                    if not can_move(piece[1], piece[0], [fr, fc], [tr, tc], game['board']):
                        continue

                    dest = game['board'][tr][tc]
                    if dest and dest[0] == color:
                        continue

                    test_board = apply_move_to_board(game['board'], [fr, fc], [tr, tc])
                    if is_king_in_check(test_board, color):
                        continue

                    legal_moves.append({ 'from': [fr, fc], 'to': [tr, tc] })

    return legal_moves