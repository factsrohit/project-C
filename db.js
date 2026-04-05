const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, 'data', 'db.sqlite');

/*------------------------------- Set Up Database ---------------------------------*/

const _db = new Database(dbPath);
console.log("Connected to SQLite database.");

// Wrapper object that mimics the sqlite3 async API
const db = {
    runAsync: (sql, params = []) => {
        return new Promise((resolve, reject) => {
            try {
                const stmt = _db.prepare(sql);
                const result = stmt.run(params);
                // Mimic sqlite3's `this` context: { lastID, changes }
                resolve({ lastID: result.lastInsertRowid, changes: result.changes });
            } catch (err) {
                reject(err);
            }
        });
    },

    getAsync: (sql, params = []) => {
        return new Promise((resolve, reject) => {
            try {
                const stmt = _db.prepare(sql);
                resolve(stmt.get(params));
            } catch (err) {
                reject(err);
            }
        });
    },

    allAsync: (sql, params = []) => {
        return new Promise((resolve, reject) => {
            try {
                const stmt = _db.prepare(sql);
                resolve(stmt.all(params));
            } catch (err) {
                reject(err);
            }
        });
    },

    execAsync: (sql) => {
        return new Promise((resolve, reject) => {
            try {
                _db.exec(sql);
                resolve();
            } catch (err) {
                reject(err);
            }
        });
    },
};

/*---------- Initialise Tables --------------*/
(async () => {
    try {
        console.log(`Initialising tables`);
        await db.runAsync(`CREATE TABLE IF NOT EXISTS users(
            userid INTEGER PRIMARY KEY AUTOINCREMENT,
            username VARCHAR(50),
            password VARCHAR(50)
        );`);
        console.log(`Tables initialised`);
    } catch (err) {
        console.log(err);
    }
})();

module.exports = { db };