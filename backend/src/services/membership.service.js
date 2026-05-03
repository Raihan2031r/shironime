const Membership = require('../models/membership.model');
const User = require('../models/user.model');
const { AppError } = require('../middleware/errorHandler');

class MembershipService{
    static async subscribe(userId){
        const user = await User.findById(userId);
        if(!user) {
            throw new AppError('User not found', 404);
        }

        const membership = await Membership.getStatus(userId);
        if (!membership){
            return await Membership.subscribe(userId);
        } else {
            return await Membership.renewSubscription(userId);
        }
    }

    static async getStatus(userId){
        const result = await Membership.getStatus(userId);
        return result;
    }

    static async cancelSubscription(userId){
        const user = await User.findById(userId);
        if(!user) {
            throw new AppError('User not found', 404);
        }

        const membership = await Membership.getStatus(userId);
        if(!membership){
            throw new AppError('User has\'t subscribed before', 404);
        }

        if (membership.status === 'canceled') {
            throw new AppError('Subscription already canceled', 400);
        }
        
        const canceledMembership = await Membership.cancelSubscription(userId);
        return canceledMembership;
    }
}

module.exports = MembershipService;