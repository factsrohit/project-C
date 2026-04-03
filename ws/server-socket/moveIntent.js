const { applyMove, isPlayersTurn , isLegalMove, } = require('../../game-utils/chess.js');
const  {games, players, sendTo, broadcastToGame, stopGame }= require('../../game-utils/manager.js');


module.exports = {
    type:'moveIntent',
    execute: (e,ws)=>{
        moveIntent(e,ws);
    }
}


function moveIntent(msg,ws) {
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

    const newGame = applyMove(game, msg.data.from, msg.data.to);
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