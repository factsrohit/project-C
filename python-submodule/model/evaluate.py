PIECE_VALUES = {
    'WP': 100,  'WN': 320,  'WB': 330,  'WR': 500,  'WQ': 900,  'WK': 20000,
    'BP':-100,  'BN':-320,  'BB':-330,  'BR':-500,  'BQ':-900,  'BK':-20000,
}

# Knights should be in the center, not the edges
KNIGHT_TABLE = [
    [-50,-40,-30,-30,-30,-30,-40,-50],
    [-40,-20,  0,  0,  0,  0,-20,-40],
    [-30,  0, 10, 15, 15, 10,  0,-30],
    [-30,  5, 15, 20, 20, 15,  5,-30],
    [-30,  0, 15, 20, 20, 15,  0,-30],
    [-30,  5, 10, 15, 15, 10,  5,-30],
    [-40,-20,  0,  5,  5,  0,-20,-40],
    [-50,-40,-30,-30,-30,-30,-40,-50],
]

PAWN_TABLE = [
    [ 0,  0,  0,  0,  0,  0,  0,  0],
    [50, 50, 50, 50, 50, 50, 50, 50],
    [10, 10, 20, 30, 30, 20, 10, 10],
    [ 5,  5, 10, 25, 25, 10,  5,  5],
    [ 0,  0,  0, 20, 20,  0,  0,  0],
    [ 5, -5,-10,  0,  0,-10, -5,  5],
    [ 5, 10, 10,-20,-20, 10, 10,  5],
    [ 0,  0,  0,  0,  0,  0,  0,  0],
]

PST = {
    'WN':  KNIGHT_TABLE,
    'BN': [row[::-1] for row in reversed(KNIGHT_TABLE)],  # mirror for Black
    'WP':  PAWN_TABLE,
    'BP': [row[::-1] for row in reversed(PAWN_TABLE)],
    # add WB, WR, WQ, WK, BB, BR, BQ, BK similarly
}

def evaluate(game):
    score = 0
    for r, row in enumerate(game['board']):
        for c, piece in enumerate(row):
            if piece:
                score += PIECE_VALUES[piece]
                if piece in PST:
                    # White bonus is positive, Black bonus is negative
                    multiplier = 1 if piece[0] == 'W' else -1
                    score += multiplier * PST[piece][r][c]
    return score
# Starting position: Both sides equal, so score = 0
# After White captures a paWn: score = +100
# After Black Wins a queen: score jumps very negative