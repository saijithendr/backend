import SubscriptionController from '@Controllers/subscription.controller';
import { validateRequest } from '@Middlewares/auth.middleware';
import express from 'express';

const router = express.Router();

const SubscriptionSchema = {
	tenantId: { type: 'string' },
	planId: { type: 'string' },
	hospitalId: { type: 'string' },
	branchId: { type: 'string', optional: true },
	startDate: { type: 'string' },
	trialEndsAt: { type: 'string', optional: true },
	endDate: { type: 'string', optional: true },
	status: { type: 'string' },
	usageStats: { type: 'object', optional: true },
	isTrial: { type: 'boolean', optional: true },
};

router.post('/', validateRequest(SubscriptionSchema), async (req, res) => {
	await SubscriptionController.createSubscription(req, res);
});

router.get('/', async (req, res) => {
	await SubscriptionController.getSubscriptions(req, res);
});

router.get('/:id', async (req, res) => {
	await SubscriptionController.getSubscriptionById(req, res);
});

router.put('/:id', validateRequest(SubscriptionSchema), async (req, res) => {
	await SubscriptionController.updateSubscription(req, res);
});

router.delete('/:id', async (req, res) => {
	await SubscriptionController.deleteSubscription(req, res);
});

// ✅ Extra: Activate subscription
router.post('/:id/activate', async (req, res) => {
	await SubscriptionController.activateSubscription(req, res);
});

// ✅ Extra: Cancel subscription
router.post('/:id/cancel', async (req, res) => {
	await SubscriptionController.cancelSubscription(req, res);
});

// ✅ Extra: Get active subscription for tenant
router.get('/tenant/:tenantId/active', async (req, res) => {
	await SubscriptionController.getActiveSubscriptionForTenant(req, res);
});

// ✅ Extra: Check usage limits for subscription
router.get('/:id/usage-limits', async (req, res) => {
	await SubscriptionController.getUsageLimits(req, res);
});

export default router;
