# test.py
from chess_logic import get_all_legal_moves, is_game_over, apply_move
from .evaluate import evaluate

def minimax(game, depth, is_maximizing):
    """
    game:           the current game state object
    depth:          how many more levels to search
    is_maximizing:  True = White's turn, False = Black's turn
    returns:        the best score achievable from this position
    """
    # Base case: depth 0 or game over — evaluate the position
    if depth == 0 or is_game_over(game):
        return evaluate(game)  # your hand-crafted score function

    legal_moves = get_all_legal_moves(game)

    if is_maximizing:  # White — wants highest score
        best = float('-inf')
        for move in legal_moves:
            new_game = apply_move(game, move['from'], move['to'])
            score    = minimax(new_game, depth - 1, False)
            best     = max(best, score)
        return best

    else:              # Black — wants lowest score
        best = float('inf')
        for move in legal_moves:
            new_game = apply_move(game, move['from'], move['to'])
            score    = minimax(new_game, depth - 1, True)
            best     = min(best, score)
        return best

def get_best_move(game, depth=4):
    """Pick the best move for the current player."""
    player = game['turn']
    best_move, best_score = None, float('-inf')
    for move in get_all_legal_moves(game):
        new_game = apply_move(game, move['from'], move['to'])
        score    = minimax(new_game, depth - 1, player=='black')
        if score > best_score:
            best_score, best_move = score, move
    return best_move