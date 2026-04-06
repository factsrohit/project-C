# chess_logic/apply_move_to_board.py

def apply_move_to_board(board, from_sq, to_sq):
    fr, fc = int(from_sq[0]), int(from_sq[1])
    tr, tc = int(to_sq[0]),   int(to_sq[1])

    # board.copy() only shallow copies the outer list — rows are still shared
    # must copy each row individually
    new_board = [row[:] for row in board]

    new_board[tr][tc] = new_board[fr][fc]
    new_board[fr][fc] = None

    return new_board