# model/minimax.py
import time
from chess_logic import get_all_legal_moves, apply_move, is_game_over
from .evaluate import evaluate
from .order_moves import order_moves


def minimax_ab(game, depth, alpha, beta, is_maximizing, deadline):
    if time.time() > deadline:
        raise TimeoutError

    if depth == 0 or is_game_over(game):
        return evaluate(game)

    legal_moves = order_moves(get_all_legal_moves(game), game)

    if is_maximizing:
        best = float("-inf")
        for move in legal_moves:
            new_game = apply_move(game, move["from"], move["to"])
            score = minimax_ab(new_game, depth - 1, alpha, beta, False, deadline)
            best = max(best, score)
            alpha = max(alpha, best)
            if beta <= alpha:
                break
        return best
    else:
        best = float("inf")
        for move in legal_moves:
            new_game = apply_move(game, move["from"], move["to"])
            score = minimax_ab(new_game, depth - 1, alpha, beta, True, deadline)
            best = min(best, score)
            beta = min(beta, best)
            if beta <= alpha:
                break
        return best


def get_best_move_ab(game, depth, alpha, beta, deadline):
    is_maximizing = game["turn"] == "white"
    best_move = None
    moves = order_moves(get_all_legal_moves(game), game)

    if is_maximizing:
        best_score = float("-inf")
        for move in moves:
            if time.time() > deadline:
                return best_move if best_move else moves[0]
            try:
                new_game = apply_move(game, move["from"], move["to"])
                score = minimax_ab(new_game, depth - 1, alpha, beta, False, deadline)
            except TimeoutError:
                return best_move if best_move else moves[0]
            if score > best_score:
                best_score, best_move = score, move
            alpha = max(alpha, best_score)
    else:
        best_score = float("inf")
        for move in moves:
            if time.time() > deadline:
                return best_move if best_move else moves[0]
            try:
                new_game = apply_move(game, move["from"], move["to"])
                score = minimax_ab(new_game, depth - 1, alpha, beta, True, deadline)
            except TimeoutError:
                return best_move if best_move else moves[0]
            if score < best_score:
                best_score, best_move = score, move
            beta = min(beta, best_score)

    return best_move
