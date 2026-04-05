const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'data', 'db.sqlite');

/*------------------------------- Set Up DataBase ---------------------------------*/

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) console.error(err.message);
    console.log("Connected to SQLite database.");
});


const { promisify } = require('util');
/*---------- Convert to Promise-based API --------------*/
db.runAsync = promisify(db.run).bind(db);
db.getAsync = promisify(db.get).bind(db);
db.allAsync = promisify(db.all).bind(db);
db.execAsync = promisify(db.exec).bind(db);
db.prepareAsync = promisify(db.prepare).bind(db);

(async ()=> { try{
    console.log(`intitialing tables`)
        await db.runAsync(`create table IF NOT EXISTS users(
            userid INTEGER PRIMARY KEY autoincrement,
            username VARCHAR(50),
            password VARCHAR(50) 
            );`)
    console.log(`tables initialised`);
}catch(err){
    console.log(err);
}
})();

module.exports = { db };