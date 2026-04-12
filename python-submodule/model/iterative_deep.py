import time
from .minimax import get_best_move_ab


def iterative_deepening(game, time_limit_seconds=2.0):
    start = time.time()
    best_move = None

    for depth in range(1, 20):
        depth_start = time.time()
        try:
            move = get_best_move_ab(
                game, depth, float("-inf"), float("inf"), start + time_limit_seconds
            )
            best_move = move
            print(f"Depth {depth}: {time.time()-depth_start:.2f}s — best={best_move}")
        except TimeoutError:
            print(f"Timeout at depth {depth}")
            break

        if time.time() - start > time_limit_seconds:
            break

    return best_move
