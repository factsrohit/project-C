export default{
    type:'showWinner',
    execute: (e)=>{
        displayWinner(e);
    }
}

function displayWinner(e){
    const winnerPopUp = document.getElementById('winnerPopUp');
    const winnerMsg = document.getElementById('winnerMsg');
    winnerMsg.textContent=`winner has been decided, ${e.reason}`;
    winnerPopUp.style.display='flex';
    console.log('winner decided');
    setTimeout(()=>{
        winnerPopUp.style.display='none';
    },7000);
}