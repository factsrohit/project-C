from chess_logic import is_promotion, gives_check
from .evaluate import PIECE_VALUES

def order_moves(moves, game):
    """
    Score moves heuristically — higher score = try first.
    Uses MVV-LVA: Most Valuable Victim - Least Valuable Attacker
    """
    def move_score(move):
        priority = 0
        fr, fc = move['from']
        tr, tc = move['to']

        attacker = game['board'][fr][fc]
        victim   = game['board'][tr][tc]

        if victim:
            # Capture: value of captured piece
            priority += abs(PIECE_VALUES[victim]) - abs(PIECE_VALUES[attacker]) * 0.1

        if is_promotion(move, game):
            priority += 800   # promoting a pawn is huge

        if gives_check(move, game):
            priority += 50    # checks are often good

        return priority

    return sorted(moves, key=lambda m: move_score(m), reverse=True)