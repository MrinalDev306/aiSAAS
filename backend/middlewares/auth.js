import { clerkClient } from "@clerk/express";

// Middle ware to check user Id has premium plan 

export const auth = async (req, res, next) => {
    try {
        const { userId, has } =  req.auth();
        const hasPremiumPlan = await has({ plan: 'premium' });

        const user = await clerkClient.users.getUser(userId);

        if (hasPremiumPlan) {
            // A premium user. Reset free usage count.
            await clerkClient.users.updateUserMetadata(userId, {
                privateMetadata: {
                    free_usage: 0
                }
            });
            req.plan = 'premium';
            req.free_usage = 0;
        } else {
            // A free user. Use the existing free_usage count.
            req.plan = 'free';
            req.free_usage = user.privateMetadata.free_usage || 0; // Use 0 if not defined
        }
        
        next();

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}