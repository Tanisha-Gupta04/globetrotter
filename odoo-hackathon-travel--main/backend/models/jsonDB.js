const fs = require('fs');
const path = require('path');
const dbPath = path.join(__dirname, '..', 'database.json');

const initDB = () => {
    if (!fs.existsSync(dbPath)) {
        fs.writeFileSync(dbPath, JSON.stringify({ users: [], trips: [] }, null, 2));
    }
};

const getDB = () => JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
const saveDB = (data) => fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

module.exports = { initDB, getDB, saveDB };
