const express = require(`express`);
const { createServer } = require(`http`);
const { WebSocketServer } = require('ws');
const session = require('express-session');
const path = require('path');


const app = express();
const server = createServer(app);
const wss = new WebSocketServer({ noServer: true });

const { db } = require(`./db.js`);


app.use(express.static('frontend'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const sessionParser = session({
    secret: 'your-secret-key',
    resave: false,
    saveUninitialized: false,
});

app.use(sessionParser); // Express uses it

server.on('upgrade', (request, socket, head) => {
    sessionParser(request, {}, () => { // same parser
        wss.handleUpgrade(request, socket, head, (ws) => {
            wss.emit('connection', ws, request);
        });
    });
});


function isAuthenticated(req, res, next) {
    const publicRoutes = ['/login-page', '/register-user', '/login'];

    if (publicRoutes.includes(req.path)) {
        return next();
    }

    if (req.session.user) {
        next();
    } else {
        res.redirect('/login-page');
    }
}

app.use(isAuthenticated);

app.get('/home', (req, res) => {
    res.sendFile(path.join(__dirname, '/frontend/homepage.html'));
});

const register_user = async (username, password) => {
    if (!username) return;
    const userExists = await db.getAsync(`select* from users where username = ?`, [username]);
    if (userExists) return;
    const result = await db.runAsync(`insert into users(username, password) values(?,?)`, [username, password]);
    //set session
    if (result) {
        console.log(result);

    } else {
        console.log('registeration failed');
    }
};


app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    let user = await db.getAsync(
        `SELECT * FROM users WHERE username = ?`,
        [username]
    );

    if (!user) {
        await register_user(username, password);

        user = await db.getAsync(
            `SELECT * FROM users WHERE username = ?`,
            [username]
        );
    }
    console.log(password, user.password);
    if (user.password != password) {
        return res.send({ success: 'failed', reason: 'wrong password' });
    }
    req.session.user = {
        id: user.userid,
        username: user.username
    };

    res.redirect('/home');
});


app.get('/login-page', (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend/login_page.html'));
});
app.get('/logout', (req, res) => {
    req.session.destroy(() => {
        res.redirect('/login-page');
    })
});
app.get('/', (req, res) => {
    res.redirect('/login-page');
})


const { wsId, sendTo } =require('./game-utils/manager.js');

wss.on('connection', (ws, req) => {
    if(req && req.session && req.session.user && req.session.user.id){
        ws.id=req.session.user.id;
        wsId.set(req.session.user.id, ws);
        sendTo(ws.id, {type:'connected' ,username:req.session.user.username});
    }
    require('./ws/ws_init.js')(ws, req);
    require('./ws/ws_message.js')(ws, req);
    require('./ws/ws_close.js')(ws, req);

});




server.listen(3000, () => {
    console.log(`server started at port 3000`);
})


