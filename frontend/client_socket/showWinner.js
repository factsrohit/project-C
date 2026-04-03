export default{
    type:'showWinner',
    execute: (e)=>{
        displayWinner(e);
    }
}

function displayWinner(e){
    const winnerPopUp = document.getElementById('winnerPopUp');
    winnerPopUp.innerHTML=`<p style="color:blue;"> winner has been decided, ${e.reason} </p>`;
    winnerPopUp.style.display='block';
    console.log('winner decided');
    setTimeout(()=>{
        winnerPopUp.style.display='none';
    },10000);
}