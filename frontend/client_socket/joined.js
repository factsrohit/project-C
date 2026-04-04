export default {
    type: 'joined',
    execute: (e) => {
        startGame(e);
    }

}

function startGame(e) {
    const match = document.getElementById('match');
    const setGameId = document.getElementById('game-id');
    const versus = document.getElementById('versus');
    const board = document.getElementById('boardBox');
    const playerColor = e.color;
    match.dataset.color = playerColor;
    if (playerColor === 'black') {
        board.classList.add('black-view');
    } else {
        board.classList.remove('black-view');
    }
    announce.innerText = `match found 
            you are player : ${e.color}`;
    setGameId.innerText = ` Game ID: ${e.gameId}`;
    versus.innerText = `${e.players.white}(white) VS ${e.players.black}(black)`.toUpperCase();

    match.style.display = 'block';
}

