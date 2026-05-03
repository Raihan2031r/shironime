// src/services/membershipScheduler.js
const cron = require('node-cron');
const db = require('../config/database');

const checkMembershipExpiry = () => {
    cron.schedule('0 * * * *', async () => {
        try {
            const result = await db.query(
                `UPDATE memberships
                    SET status = 'expired'
                    WHERE status = 'active'
                    AND expires_at < NOW()
                RETURNING id`
            );
            console.log(`[MembershipJob] ${result.rowCount} memberships expired`);
        } catch (err) {
            console.error('[MembershipJob] Error:', err);
        }
    });

    console.log('[MembershipJob] Membership expiry scheduler started');
};

module.exports = { checkMembershipExpiry };