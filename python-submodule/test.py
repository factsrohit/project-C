# test.py
from chess_logic import get_all_legal_moves, get_game_status, apply_move
from model import get_best_move_ab
import time



game = {
    'id':    'test',
    'turn':  'white',
    'board': [
        ['BR','BN','BB','BQ','BK','BB','BN','BR'],
        ['BP','BP','BP','BP','BP','BP','BP','BP'],
        [None,None,None,None,None,None,None,None],
        [None,None,None,None,None,None,None,None],
        [None,None,None,None,None,None,None,None],
        [None,None,None,None,None,None,None,None],
        ['WP','WP','WP','WP','WP','WP','WP','WP'],
        ['WR','WN','WB','WQ','WK','WB','WN','WR'],
    ]
}

moves = get_all_legal_moves(game)
print(f'Legal moves from start: {len(moves)}')  # should be 20 for starting game state of chess
print(get_game_status(game))                     # should be 'playing'

def print_current_board(game):
    board = game['board']
    
    # Convert everything to string first
    str_board = [[str(cell) for cell in row] for row in board]
    
    # Find max width of any cell
    max_width = max(len(cell) for row in str_board for cell in row)
    
    # Add padding
    cell_width = max_width + 2
    
    # Create horizontal line
    line = "+" + "+".join(["-" * cell_width] * 8) + "+"
    
    for row in str_board:
        print(line)
        print("|" + "|".join(f"{cell:^{cell_width}}" for cell in row) + "|")
    print(line)

for i in range(100):
    start = time.perf_counter()
    res = get_best_move_ab(game, 4) #cannot handle more than 4 depth without ordered alpha beta pruning
    end = time.perf_counter()
    if res is None:
        print('Gameover')
        print(f'time taken to predict move: {end-start:.4f} S')
        break
    game = apply_move(game, res['from'], res['to'])
    print(f' move no {i+1}')
    print(f'time taken to predict move: {end-start:.4f} S')
    print_current_board(game)


