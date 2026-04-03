export default{
    type:'connected',
    execute: (e)=>{
    document.getElementById('playerName').innerText=`You are Connected as ${e.username}`;
    }
}