PIECE_VALUES = {
    'WP': 100,  'WN': 320,  'WB': 330,  'WR': 500,  'WQ': 900,  'WK': 20000,
    'BP':-100,  'BN':-320,  'BB':-330,  'BR':-500,  'BQ':-900,  'BK':-20000,
}

def evaluate(game):
    """
    Returns score from White's perspective.
    Positive = White is ahead, negative = Black is ahead.
    """
    score = 0
    for row in game['board']:
        for piece in row:
            if piece:
                score += PIECE_VALUES[piece]
    return score

# Starting position: Both sides equal, so score = 0
# After White captures a paWn: score = +100
# After Black Wins a queen: score jumps very negative