import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from chess_logic import get_all_legal_moves, get_game_status, apply_move

app = Flask(__name__)
CORS(app)  # allows your Node.js server to call this

@app.route('/health', methods=['GET'])
def health():
    return jsonify({ 'status': 'ok' })

@app.route('/move', methods=['POST'])
def get_move():
    data = request.json
    game = data['game']
    # placeholder — minimax / MCTS will go here
    moves = get_all_legal_moves(game)
    if not moves:
        return jsonify({ 'error': 'no legal moves' }), 400
    move = moves[0]  # replace with minimax later
    return jsonify(move)

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5001))  # Render injects PORT automatically
    app.run(host='0.0.0.0', port=port)