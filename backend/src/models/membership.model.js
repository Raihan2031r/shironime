const db = require('../config/database');

class Membership {
    static async subscribe(userId) {
        const expirationDate = new Date();
        expirationDate.setMonth(expirationDate.getMonth() + 1);
        const query = 'INSERT INTO memberships (user_id, expires_at) VALUES ($1, $2) RETURNING *';
        const values = [userId, expirationDate];
        const subs = await db.query(query, values);
        return subs.rows[0];
    }

    static async getStatus(userId) {
        const result = await db.query('SELECT status, expires_at FROM memberships WHERE user_id = $1', [userId]);
        return result.rows[0] ?? null;
    }

    static async cancelSubscription(userId) {
        const result = await db.query('SELECT * FROM memberships WHERE user_id = $1', [userId]);
        
        const updateQuery = 'UPDATE memberships SET status = $1 WHERE user_id = $2 RETURNING *';
        const updateValues = ['canceled', userId];
        const updateResult = await db.query(updateQuery, updateValues);
        return updateResult.rows[0];
    }

    static async renewSubscription(userId) {
        const result = await db.query('SELECT * FROM memberships WHERE user_id = $1', [userId]);

        const membership = result.rows[0];
        const now = new Date();
        const currentExpiry = new Date(membership.expires_at);

        const newExpiry = currentExpiry > now
            ? new Date(currentExpiry.setMonth(currentExpiry.getMonth() + 1))
            : new Date(now.setMonth(now.getMonth() + 1));

        const updateResult = await db.query(
            `UPDATE memberships SET expires_at = $1, status = 'active' WHERE user_id = $2 RETURNING *`,
            [newExpiry, userId]
        );
        return updateResult.rows[0];
    }
}


module.exports = Membership;