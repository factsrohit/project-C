# test.py
from chess_logic import get_all_legal_moves, is_game_over, apply_move
from .evaluate import evaluate


def minimax_ab(game, depth, alpha, beta, is_maximizing):
    if depth == 0 or is_game_over(game):
        return evaluate(game)

    legal_moves = get_all_legal_moves(game)

    if is_maximizing:
        best = float("-inf")
        for move in legal_moves:
            score = minimax_ab(apply_move(game, move['from'], move['to']), depth - 1, alpha, beta, False)
            best = max(best, score)
            alpha = max(alpha, best)
            if beta <= alpha:  # ← THE PRUNE
                break  # Black won't allow this branch
        return best
    else:
        best = float("inf")
        for move in legal_moves:
            score = minimax_ab(apply_move(game, move['from'], move['to']), depth - 1, alpha, beta, True)
            best = min(best, score)
            beta = min(beta, best)
            if beta <= alpha:  # ← THE PRUNE
                break  # White won't allow this branch
        return best


def get_best_move_ab(game, depth=6, alpha=float("-inf"), beta=float("inf")):
    """Pick the best move for the current player."""
    player = game["turn"]
    is_maximising = player=='white'
    best_move, best_score = None, float("-inf")
    for move in get_all_legal_moves(game):
        new_game = apply_move(game, move["from"], move["to"])
        score = minimax_ab(new_game, depth - 1, alpha, beta, not is_maximising )
        if score > best_score:
            best_score, best_move = score, move
        """ this playing with mindset of giving player white the advantage """

        """
        if is_maximizing:
            if score > best_score:
                best_score, best_move = score, move
        else:
            if score < best_score:
                best_score, best_move = score, move
        """
    return best_move
