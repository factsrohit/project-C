def is_promotion(move, game):
    """
    A pawn promotion occurs when a pawn reaches the back rank.
    White pawns promote on row 0, Black pawns on row 7.
    """
    fr, fc = move['from']
    tr, tc = move['to']

    piece = game['board'][fr][fc]
    if piece == 'WP' and tr == 0:
        return True
    if piece == 'BP' and tr == 7:
        return True
    return False