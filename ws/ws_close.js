
const { wsId, players, broadcastToGame, stopGame }= require('../game-utils/manager.js');

module.exports = (ws, req) => {
    if (!ws.username) {
        ws.send(JSON.stringify({ type: 'error', message: 'Unauthorized' }));
        ws.close(1008, 'Unauthorized');
        return;
    }
    ws.on('close', () => {
        console.log(`a client disconnected with id : `, ws.id);
        wsId.delete(ws.id);
        let player;
        player = players.get(ws.id);
        if (player) {
            let game = player.gameId;
            broadcastToGame(game, { type: 'matchEnd', reason:'Opponent left the match' });
            stopGame(game);
        }
    });
}