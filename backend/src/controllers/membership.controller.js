const MembershipService = require('../services/membership.service');
const { AppError } = require('../middleware/errorHandler');

class MembershipController {
    static async subscribe(req, res, next) {
        try {
            const userId = req.user.userId;
            // console.log('User ID for subscription:', userId);
            const membership = await MembershipService.subscribe(userId);
            res.status(200).json({
                success: true,
                message: 'Subscription successful',
                payload: membership,
            });
        } catch (error) {
            next(error);
        }
    }

    static async getStatus(req, res, next) {
        try {
            const userId = req.user.userId;
            const status = await MembershipService.getStatus(userId);
            res.status(200).json({
                success: true,
                message: 'Membership status retrieved successfully',
                payload: status,
            });
        } catch (error) {
            next(error);
        }
    }

    static async cancelSubscription(req, res, next) {
        try {
            const userId = req.user.userId; 
            const canceledMembership = await MembershipService.cancelSubscription(userId);
            res.status(200).json({
                success: true,
                message: 'Subscription canceled successfully',
                payload: canceledMembership,
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = MembershipController;