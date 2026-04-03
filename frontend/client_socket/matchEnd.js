export default{
    type:'matchEnd',
    execute: (e)=>{
       endMatch(e);
    }
}
function endMatch(e){
    const announce = document.getElementById('announce');
    const match = document.getElementById('match');
    match.style.display='none';
    announce.innerText = `${e.reason}`;
}