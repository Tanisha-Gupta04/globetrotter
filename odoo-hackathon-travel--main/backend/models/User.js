const { getDB, saveDB } = require('./jsonDB');
const crypto = require('crypto');

class User {
    static async findOne(query) {
        const db = getDB();
        return db.users.find(u => {
            let match = true;
            for (let key in query) {
                if (u[key] !== query[key]) match = false;
            }
            return match;
        }) || null;
    }

    constructor(data) {
        Object.assign(this, data);
        this._id = crypto.randomUUID();
        this.createdAt = new Date().toISOString();
    }

    async save() {
        const db = getDB();
        db.users.push(this);
        saveDB(db);
        return this;
    }
}

module.exports = User;
