# chess_logic/is_path_clear.py

def is_path_clear(board, from_sq, to_sq):
    fr, fc = int(from_sq[0]), int(from_sq[1])
    tr, tc = int(to_sq[0]),   int(to_sq[1])

    if not (0 <= fr < 8 and 0 <= tr < 8 and 0 <= fc < 8 and 0 <= tc < 8):
        return False

    row_step = 0 if tr == fr else (1 if tr > fr else -1)
    col_step = 0 if tc == fc else (1 if tc > fc else -1)

    r = fr + row_step
    c = fc + col_step

    while r != tr or c != tc:
        if board[r][c] is not None:
            return False
        r += row_step
        c += col_step

    return True