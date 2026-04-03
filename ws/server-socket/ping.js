module.exports = {
    type:'ping',
    execute: (e,ws)=>{
        ws.send('pong');
    }
}