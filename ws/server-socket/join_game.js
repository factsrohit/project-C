const  {games, players, waitingQueue, sendTo, broadcastToGame, checkExistingGame, playerName, createGame}= require('../../game-utils/manager.js');

module.exports = {
    type:'join_game',
    execute: (e,ws)=>{
        joinGame(e,ws);
    }
}


function joinGame(e,ws) {

    console.log('player trying to start game');

    if (checkExistingGame(ws.id)) {
        return sendTo(ws.id, { type: 'error', message: 'already in a game / game queue' });
    }

    let foundGame = null;
    /*console.log(waitingQueue);*/
    if (waitingQueue.size() > 0) {
        foundGame = waitingQueue.dequeue();
        foundGame = games.get(foundGame);
    }

    /*console.log(`found game : `, foundGame);*/

    if (foundGame) {
        foundGame.players = { ...foundGame.players, black: ws.id };

        foundGame.status = 'playing';
        players.set(ws.id, { gameId: foundGame.id, color: 'black' });

        // Tell both players the game is starting
        let otherplayer = foundGame.players.white;
        sendTo(otherplayer, {
            type: 'joined', color: 'white', gameId: foundGame.id, players: { white: playerName(otherplayer), black: playerName(ws.id) },
        });
        sendTo(ws.id, {
            type: 'joined', color: 'black', gameId: foundGame.id, players: { white: playerName(otherplayer), black: playerName(ws.id) },
        });
        broadcastToGame(foundGame.id, { type: 'turn_update', turn: 'white' });
        broadcastToGame(foundGame.id, { type: 'board_update', board: foundGame.board });

    } else {
        const new_game = createGame(ws.id);
        new_game.players.white = ws.id;

        games.set(new_game.id, new_game);

        players.set(ws.id, { gameId: new_game.id, color: 'white' });
        waitingQueue.enqueue(new_game.id);
        sendTo(ws.id, { type: 'waiting', message: 'Waiting for opponent...' });
        console.log('gamestarted', new_game.id);
    }
}