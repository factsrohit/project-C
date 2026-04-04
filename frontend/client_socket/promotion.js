
let pendingPromotion = null; // { at: [r,c], color: 'w'|'b' } — set when promotion needed

function getPendingPromotion()       { return pendingPromotion; }
function setPendingPromotion(value)  { pendingPromotion = value; }

function showPromotionPicker(color) {
    const overlay = document.getElementById('promotion-overlay');
    const options = document.querySelectorAll('.promotion-option');

    const PIECES = {
        WQ: '♕', WR: '♖', WB: '♗', WN: '♘',
        BQ: '♛', BR: '♜', BB: '♝', BN: '♞',
    };

    // Update each button's piece symbol to match the player's color
    options.forEach(btn => {
        const type = btn.dataset.piece; // 'Q', 'R', 'B', 'N'
        btn.textContent = PIECES[color + type];
        btn.dataset.color = color;
    });

    overlay.classList.remove('hidden');
}

function hidePromotionPicker() {
    document.getElementById('promotion-overlay').classList.add('hidden');
    pendingPromotion = null;
}


export { setPendingPromotion, getPendingPromotion, showPromotionPicker, hidePromotionPicker };