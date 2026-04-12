# test.py
from chess_logic import get_all_legal_moves, get_game_status, apply_move
from model import iterative_deepening
import time
import threading
import tkinter as tk


# ---------------- GAME STATE ----------------
game = {
    "id": "test",
    "turn": "white",
    "board": [
        ["BR", "BN", "BB", "BQ", "BK", "BB", "BN", "BR"],
        ["BP", "BP", "BP", "BP", "BP", "BP", "BP", "BP"],
        [None, None, None, None, None, None, None, None],
        [None, None, None, None, None, None, None, None],
        [None, None, None, None, None, None, None, None],
        [None, None, None, None, None, None, None, None],
        ["WP", "WP", "WP", "WP", "WP", "WP", "WP", "WP"],
        ["WR", "WN", "WB", "WQ", "WK", "WB", "WN", "WR"],
    ],
}

moves = get_all_legal_moves(game)
print(f"Legal moves from start: {len(moves)}")
print(get_game_status(game))


# ---------------- TKINTER UI ----------------
root = tk.Tk()
root.title("Chess AI Viewer")

piece_map = {
    "WK": "♔", "WQ": "♕", "WR": "♖", "WB": "♗", "WN": "♘", "WP": "♙",
    "BK": "♚", "BQ": "♛", "BR": "♜", "BB": "♝", "BN": "♞", "BP": "♟",
}

cells = []

def init_board():
    for r in range(8):
        row_cells = []
        for c in range(8):
            bg_color = "#EEEED2" if (r + c) % 2 == 0 else "#769656"

            lbl = tk.Label(
                root,
                text="",
                bg=bg_color,
                fg="black",
                width=4,
                height=2,
                font=("Segoe UI Symbol", 28),
                borderwidth=1,
                relief="solid",
            )
            lbl.grid(row=r, column=c)
            row_cells.append(lbl)
        cells.append(row_cells)


def draw_board(game):
    board = game["board"]

    for r in range(8):
        for c in range(8):
            piece = piece_map.get(str(board[r][c]), "")
            cells[r][c].config(text=piece)

# ---------------- AI LOOP (THREAD) ----------------
def ai_loop():
    global game
    move_count = 0

    for i in range(100):
        start = time.perf_counter()

        res = iterative_deepening(game, time_limit_seconds=5.0)

        end = time.perf_counter()

        if res is None:
            print("Gameover")
            print(f"time taken: {end-start:.4f} s")
            break

        game = apply_move(game, res["from"], res["to"])
        move_count += 1

        print(f"move no {move_count}")
        print(f"time taken: {end-start:.4f} s")

        # ✅ SAFE UI UPDATE (main thread)
        root.after(0, lambda g=game: draw_board(g))


# ---------------- START ----------------
# Draw initial board
init_board()
draw_board(game)

# Start AI in background thread
threading.Thread(target=ai_loop, daemon=True).start()

# Start UI loop (must be last)
root.mainloop()