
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
const PIECENAMES = {
    K: 'King', Q: 'Queen', R: 'Rook', B: 'Bishop', N: 'Knight', P: 'Pawn',
};

function renderBoard(board) {
    const boardBox = document.getElementById('boardBox');
    boardBox.innerHTML = '';
    boardBox.style.display = 'block';

    const selectedPiece = document.createElement('p');
    selectedPiece.id = "selectedPiece";
    selectedPiece.textContent = "Selected Piece: NONE";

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
    if (getPendingPromotion()) return;

    const selectedPiece = document.getElementById('selectedPiece');
    const square = event.currentTarget;
    const row = parseInt(square.dataset.row);
    const col = parseInt(square.dataset.col);
    const piece = square.querySelector('.piece');

    document.querySelectorAll('.selected').forEach(s => s.classList.remove('selected'));

    if (piece && piece.dataset.name === selectedPiece.dataset.name) {
        selectedPiece.textContent = 'Selected Piece: NONE';
        delete selectedPiece.dataset.row;
        delete selectedPiece.dataset.col;
        delete selectedPiece.dataset.name;
        return;

    }
    if (selectedPiece.dataset.row) {
        sendMove(
            [selectedPiece.dataset.row, selectedPiece.dataset.col],
            [row, col], 
            selectedPiece.dataset.name
        );
        selectedPiece.textContent = `Selected Piece: NONE`;
        delete selectedPiece.dataset.row;
        delete selectedPiece.dataset.col;
        delete selectedPiece.dataset.name;
        return;
    }
    if (piece) {
        const name = piece.dataset.name;
        const symbol = piece.textContent;
        console.log(`clicked [${row}][${col}] — piece: ${name} (${symbol})`);
        selectedPiece.textContent = `Selected Piece: ${getPiece(name)}`;
        selectedPiece.dataset.name = name;
        selectedPiece.dataset.row = row;
        selectedPiece.dataset.col = col;
        square.classList.add('selected');
        return;
    }

}

function getPiece(piece) {
    let pieceName = '';
    if (piece[0] === 'W') pieceName = 'White ';
    else pieceName = 'Black '
    pieceName += PIECENAMES[piece[1]];
    return pieceName;
}

import ws from '../script.js'

function sendMove(from, to, piece) {
    const [fr, fc] = from.map(Number);
    const [tr, tc] = to.map(Number);
    console.log(piece);
    if (piece && isPromotion(piece, tr)) {
        console.log('promotion initiated');
        // Don't send yet — show picker first, send after they choose
        setPendingPromotion({ from, to });
        showPromotionPicker(piece[0]); // 'w' or 'b'
        return;
    }

    ws.send(JSON.stringify({ type: 'moveIntent', data: { from: from, to: to } }));
}

function isPromotion(pieceName, toRow) {
    if (!pieceName || pieceName[1] !== 'P') return false;
    return (pieceName[0] === 'W' && toRow === 0) ||
        (pieceName[0] === 'B' && toRow === 7);
}

// Wire up each promotion button
document.querySelectorAll('.promotion-option').forEach(btn => {
    btn.addEventListener('click', () => {
        if (!getPendingPromotion()) return;

        const pending = getPendingPromotion();
        // Now send the move AND the promotion choice together
        ws.send(JSON.stringify({
            type: 'moveIntent',
            data: {
                from: pending.from,
                to: pending.to,
                promotion: btn.dataset.piece   // 'Q', 'R', 'B', 'N'
            }
        }));

        hidePromotionPicker();
    });
});

import { setPendingPromotion, getPendingPromotion,showPromotionPicker, hidePromotionPicker } from './promotion.js';