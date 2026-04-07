# test.py
from chess_logic import get_all_legal_moves, is_game_over, apply_move
from .evaluate import evaluate
from .order_moves import order_moves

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


import time
def get_best_move_ab(game, depth=6, alpha=float("-inf"), beta=float("inf"), deadline=60.0):
    """Pick the best move for the current player."""
    player = game["turn"]
    is_maximizing = player == 'white'

    best_move = None
    alpha, beta = float("-inf"), float("inf")
    moves = get_all_legal_moves(game)
    moves = order_moves(moves, game)
    
    if is_maximizing:
        best_score = float("-inf")
        
        
        for move in moves:
            if(time.time()>deadline):
                return best_move if best_move else move
            new_game = apply_move(game, move["from"], move["to"])
            score = minimax_ab(new_game, depth - 1, alpha, beta, False)
            if score > best_score:
                best_score, best_move = score, move
            alpha = max(alpha, best_score)  # tighten the window
    else:
        best_score = float("inf")
        

        for move in moves:
            if(time.time()>deadline):
                return best_move if best_move else move
            new_game = apply_move(game, move["from"], move["to"])
            score = minimax_ab(new_game, depth - 1, alpha, beta, True)
            if score < best_score:          # Black picks the LOWEST score
                best_score, best_move = score, move
            beta = min(beta, best_score)    # tighten the window

    return best_move