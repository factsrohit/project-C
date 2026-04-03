const { Handler } = require('../custom-utils/handler.js');

const eH = new Handler();

const fs = require('fs');
const path = require('node:path');

// Path to the folder containing handlers
const handlersDir = path.join(__dirname, 'server-socket');
// Read all files in the folder
fs.readdirSync(handlersDir).forEach(file => {
    // Only include .js files
    if (file.endsWith('.js')) {
        const handlerModule = require(path.join(handlersDir, file));
        // If module exports an array, registerMany; else register single
        if (Array.isArray(handlerModule)) {
            handlerModule.forEach(h => eH.registerHandler(h.type, h.execute));
        } else {
            eH.registerHandler(handlerModule.type, handlerModule.execute);
        }
        console.log(`Registered handler: ${file}`);
    }
});

/*console.log(eH.handlerMap);*/

module.exports = { eH }