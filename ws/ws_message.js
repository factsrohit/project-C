const { eH }= require('./eventHandler.js');


module.exports = (ws, req)=> {
    if (!ws.username) {
        ws.send(JSON.stringify({ type: 'error', message: 'Unauthorized' }));
        ws.close(1008, 'Unauthorized');
        return;
    }
    ws.on('message', (raw) => {
        handleMessage(raw,ws);
    });
}

function handleMessage(event, ws){
    // Log raw message to debug
    /*console.log("Received message:", event);*/

    let e;
    try {
        e = JSON.parse(event.data || event); // event.data for browser WS, event for Node ws
    } catch (err) {
        console.error("Failed to parse JSON:", event, err);
        return; // skip invalid messages
    }

    const handlers = eH.getHandlers(e.type);
    /*console.log(handlers);*/
    if(!handlers || handlers.length === 0){
        console.warn('no handlers for event of type: ',e.type);
        return;
    }
    handlers.forEach(fn => {
        /*console.log('handling : ',fn);*/
        try{
            fn(e,ws);
        }catch(err){
            console.log('handler error',err)
        }
    });
}