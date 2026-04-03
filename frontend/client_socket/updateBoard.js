
export default {
    type: 'board_update',
    execute: (e) => {
        if (e.board) {
            renderBoard(e.board);
        }
    }
}

const PIECES = {
    WK: '♔', WQ: '♕', WR: '♖', WB: '♗', WN: '♘', WP: '♙',
    BK: '♚', BQ: '♛', BR: '♜', BB: '♝', BN: '♞', BP: '♟',
};
function renderBoard(board) {
    const boardBox = document.getElementById('boardBox');
    boardBox.innerHTML = '';
    boardBox.style.display = 'block';

    const selectedPiece = document.createElement('p');
    selectedPiece.id = "selectedPiece";
    selectedPiece.textContent = "NONE";

    boardBox.appendChild(selectedPiece);

    const boardEle = document.createElement('div');
    boardEle.id = 'board';
    board.forEach((row, rowIndex) => {
        row.forEach((piece, colIndex) => {
            const sqr = document.createElement('div');
            sqr.classList.add('square');

            const isWhite = (rowIndex + colIndex) % 2 === 0;
            if (isWhite) sqr.classList.add('light');
            else sqr.classList.add('dark');

            sqr.dataset.row = rowIndex;
            sqr.dataset.col = colIndex;

            if (piece) {
                const pieceELe = document.createElement('span');
                pieceELe.classList.add('piece');
                pieceELe.textContent = PIECES[piece];
                pieceELe.dataset.name = piece;

                sqr.appendChild(pieceELe);
            }

            sqr.addEventListener('click', onSqrClick);
            boardEle.appendChild(sqr);
        })
    });
    boardBox.appendChild(boardEle);
}

function onSqrClick(event) {
    const selectedPiece = document.getElementById('selectedPiece');
    const square = event.currentTarget;
    const row = parseInt(square.dataset.row);
    const col = parseInt(square.dataset.col);
    const piece = square.querySelector('.piece');
    if (piece && piece.dataset.name === selectedPiece.textContent) {
        selectedPiece.textContent = 'NONE';
        delete selectedPiece.dataset.row;
        delete selectedPiece.dataset.col;
        return;

    }
    if (selectedPiece.dataset.row) {
        sendMove(
            [ selectedPiece.dataset.row, selectedPiece.dataset.col ],
            [ row, col ]
        );
        selectedPiece.textContent = `NONE`;
        delete selectedPiece.dataset.row;
        delete selectedPiece.dataset.col;
        return;
    }
    if (piece) {
        const name = piece.dataset.name;
        const symbol = piece.textContent;
        console.log(`clicked [${row}][${col}] — piece: ${name} (${symbol})`);
        selectedPiece.textContent = `${name}`;
        selectedPiece.dataset.row = row;
        selectedPiece.dataset.col = col;
        return;
    }

}

import ws from '../script.js'
function sendMove(moveFrom, moveTo) {
    ws.send(JSON.stringify({ type: 'moveIntent', data:{ from: moveFrom, to: moveTo } }));
}