
module.exports = (ws, req) => {
    if (req.session && req.session.user && req.session.user.username) {
        ws.username = req.session.user.username;
    } else {
        ws.send(JSON.stringify({ type: 'error', message: 'Unauthorized' }));
        console.log('Warning: WebSocket connected without a session/user');
        ws.close(1008, 'Unauthorized'); //close the ws connection;
        return;
    }
    console.log('a client connected with id: ', ws.id);

}