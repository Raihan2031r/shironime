const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/authMiddleware');
const MembershipController = require('../controllers/membership.controller');

router.post('/subscribe', authenticateToken, MembershipController.subscribe);
router.get('/status', authenticateToken, MembershipController.getStatus);
router.post('/cancel', authenticateToken, MembershipController.cancelSubscription);

module.exports = router;