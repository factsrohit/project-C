export default{
    type:'waiting',
    execute: (e)=>{
    const announce = document.getElementById('announce');

    announce.innerText = `${e.message}`;
    }
}
