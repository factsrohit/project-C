def gives_check(move, game):
    """
    Returns True if making this move leaves the opponent's king in check.
    Strategy: apply the move on a copy, then see if the opponent king
    is attacked by any of the current player's pieces.
    """
    import copy
    from chess_logic import get_all_legal_moves

    # 1. Apply move on a copy
    test_game = copy.deepcopy(game)
    fr, fc = move['from']
    tr, tc = move['to']
    piece = test_game['board'][fr][fc]
    test_game['board'][tr][tc] = piece
    test_game['board'][fr][fc] = None

    # 2. Find opponent king position
    mover   = game['turn']                          # 'white' or 'black'
    opp_king = 'BK' if mover == 'white' else 'WK'

    king_pos = None
    for r, row in enumerate(test_game['board']):
        for c, p in enumerate(row):
            if p == opp_king:
                king_pos = (r, c)
                break

    if king_pos is None:
        return False  # king already captured (shouldn't happen in legal play)

    # 3. Flip turn so get_all_legal_moves returns mover's pieces
    test_game['turn'] = mover

    # 4. Check if any of mover's moves can reach the king square
    for m in get_all_legal_moves(test_game):
        if tuple(m['to']) == king_pos:
            return True

    return False