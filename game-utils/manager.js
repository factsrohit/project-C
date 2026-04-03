const { createGame, isLegalMove, applyMove, isPlayersTurn } = require('./chess.js');


const games = new Map(); /* id -> gameState*/
const players = new Map(); /* ws.id -> gameId , color*/
const wsId = new Map();/* wsid -> ws */
const { Queue } = require('./../custom-utils/queue.js');
const waitingQueue = new Queue();

function sendTo(wsid, data) {
    try{

        let ws = wsId.get(wsid);
        if (ws && ws.readyState === 1) ws.send(JSON.stringify(data));
    }catch(err){
        console.log(err);
    }
}

function broadcastToGame(gameId, data) {
    // Find both players in this game and send to each
    try{

        let game = games.get(gameId);
        if (game) {
            let { white, black } = game.players;
            sendTo(white, data);
            sendTo(black, data);
        }
    }catch(err){
        console.log(err);
    }
}

function checkExistingGame(playerid) {
    let player;
    player = players.get(playerid);
    if (player) {
        return true;
    }
    return false;
}

function stopGame(gameid) {
    try{

        let game;
        game = games.get(gameid);
        if (game) {
            let { white, black } = game.players;
            players.delete(white);
            players.delete(black);
            if (game.status === 'waiting') waitingQueue.remove(gameid);
            games.delete(gameid);
        }
    }catch(err){
        console.log(err);
    }
}
function playerName(playerid) {
    return wsId.get(playerid).username;
}

module.exports = {createGame, games, players, wsId, waitingQueue, sendTo, broadcastToGame, checkExistingGame, stopGame, playerName }