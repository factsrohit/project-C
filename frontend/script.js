const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
const ws = new WebSocket(`${protocol}//${window.location.host}`);


document.getElementById("join-btn").addEventListener("click", join_queue);
document.getElementById("logout-btn").addEventListener("click", logout);
function logout() {
    fetch('/logout').then(() => {
        window.location.href = '/login-page';
    });
}

function join_queue() {
    ws.send(JSON.stringify({ type: 'join_game' }));
}


ws.addEventListener('open', function (e) { handleOpen(e); });
ws.addEventListener('close', function (e) { handleClose(e); });
ws.addEventListener('message', function (e) { handleMessage(e); });


const announce = document.getElementById('announce');
announce.innerText = 'script connected';

const btn = document.getElementById('send-btn');
const msg_to_send = document.getElementById('msg');

btn.onclick = () => {
    const msg = msg_to_send.value;
    ws.send(JSON.stringify({ type: 'chat', data: msg }));
};

let startTime;
let lastPong = Date.now();
let pingInterval;
let isDisconnected = false;

function updatePing(ping) {
    const el = document.getElementById('ping');
    const text = document.getElementById('pingText');
    if (!el || !text) return;

    const state =
        ping > 500 ? 'red' :
            ping > 300 ? 'orange' :
                'green';

    el.classList.remove('red', 'orange', 'green');
    el.classList.add(state);

    text.textContent = ping + " ms";
}
function handleOpen(e) {
    lastPong = Date.now();
    isDisconnected = false;
    // Clear old interval if reconnecting
    if (pingInterval) clearInterval(pingInterval);
    markConnected();
}

function handleClose(e) {
    markDisconnected();
}

function pingIntervalStart() {
    pingInterval = setInterval(() => {
        startTime = Date.now();

        try {
            ws.send(JSON.stringify({ type: "ping" }));
        } catch (err) {
            markDisconnected();
            return;
        }

        // 🐶 Watchdog check
        if (Date.now() - lastPong > 5000) {
            console.log("Watchdog: no pong → disconnected");
            markDisconnected();
        }

    }, 2000);
}
function markDisconnected() {
    if (isDisconnected) return; // prevent spam

    isDisconnected = true;
    const el = document.getElementById("conStatus");
    if (el) el.textContent = "Connection : Disconnected";

    updatePing(999);

    // optional: stop ping loop
    if (pingInterval) {
        clearInterval(pingInterval);
        pingInterval = null;
    }
}

function markConnected() {
    isDisconnected = false;
    console.log('connected');
    const el = document.getElementById("conStatus");
    if (el) el.textContent = "Connection : Connected";
    pingIntervalStart();
}

import { Handler } from './handler.js';
import updateBoard from './client_socket/updateBoard.js';
import updateJoined from './client_socket/joined.js';
import matchEndHandler from './client_socket/matchEnd.js';
import updateWaiting from './client_socket/waiting.js';
import updateTurntype from './client_socket/turn.js';
import connected from './client_socket/connected.js';
import errorHandler from './client_socket/error.js'
import winnerHandler from './client_socket/showWinner.js';

const eH = new Handler();
eH.registerMany([
    connected,
    updateBoard,
    updateJoined,
    matchEndHandler,
    updateWaiting,
    updateTurntype,
    errorHandler,
    winnerHandler
]);
/*console.log(eH.handlerMap);*/

function handleMessage(event) {
    if (event.data === "pong") {
        lastPong = Date.now()

        const latency = lastPong - startTime;

        updatePing(latency);

        if (isDisconnected) {
            markConnected();
        }
        return;
    }

    console.log(event);
    let e = JSON.parse(event.data);

    const handlers = eH.getHandlers(e.type);
    /*console.log(handlers);*/
    if (!handlers || handlers.length === 0) {
        console.warn('no handlers for event of type: ', e.type);
        return;
    }
    handlers.forEach(fn => {
        /*console.log('handling : ',fn);*/
        try {
            fn(e);
        } catch (err) {
            console.log('handler error', err)
        }
    });
}


export default ws;