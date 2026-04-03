export default{
    type:'turn_update',
    execute: (e)=>{
    const turn = document.getElementById('turn');
    turn.innerText =  `current turn : ${e.turn}`;
    }
}
