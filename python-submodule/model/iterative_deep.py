import time
from .minimax import get_best_move_ab

def iterative_deepening(game, time_limit_seconds=2.0):
    start      = time.time()
    best_move  = None

    for depth in range(1, 20):  # practically never reaches 20
        try:
            move = get_best_move_ab(game, depth,
                    alpha=float('-inf'), beta=float('inf'),
                    deadline=start + time_limit_seconds)
            best_move = move
            print(f"Depth {depth} done: best = {best_move}")
        except TimeoutError:
            print(f"Time up at depth {depth}")
            break

        if time.time() - start > time_limit_seconds:
            break

    return best_move  # always valid — last complete depth's result