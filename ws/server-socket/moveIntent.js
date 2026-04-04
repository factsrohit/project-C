const { applyMove, isPlayersTurn, isLegalMove, promote } = require('../../game-utils/chess.js');
const { games, players, sendTo, broadcastToGame, stopGame } = require('../../game-utils/manager.js');

module.exports = {
    type: 'moveIntent',
    execute: (e, ws) => {
        moveIntent(e, ws);
    }
}


function moveIntent(msg, ws) {
    /*console.log(msg.data);*/
    const player = players.get(ws.id);
    const game = games.get(player.gameId);
    if (!isPlayersTurn(game, ws.id)) {

        return sendTo(ws.id, { type: 'error', message: 'Wait For Your Turn' });

    }
    const legal = isLegalMove(game, msg.data.from, msg.data.to);
    if (!(legal.legal)) {
        return sendTo(ws.id, { type: 'error', message: legal.reason });
    }

    let newGame = applyMove(game, msg.data.from, msg.data.to);

    // If a promotion piece was sent with the move, apply it immediately
    if (msg.data.promotion) {
        //console.log('got promotion attempt');
        //console.log('promote args:', msg.data.to, typeof msg.data.to[0]);
        const result = promote(newGame.game, msg.data.to, msg.data.promotion);
        if (!result.success) {
            sendTo(ws, { type: 'error', message: 'Invalid promotion' });
            return;
        }
        newGame.game = result.game;
    }

    games.set(newGame.game.id, newGame.game);
    broadcastToGame(newGame.game.id, { type: 'turn_update', turn: newGame.game.turn });
    broadcastToGame(newGame.game.id, { type: 'board_update', board: newGame.game.board });

    if (newGame.kingCaptured) {
        let winner = newGame.game.turn === 'white' ? 'black' : 'white';
        broadcastToGame(newGame.game.id, { type: 'matchEnd', reason: 'A crown has been taken' });
        broadcastToGame(newGame.game.id, { type: 'showWinner', reason: `${winner} Won the Match!` })
        stopGame(newGame.game.id);
    }
}