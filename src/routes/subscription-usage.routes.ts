import SubscriptionUsageController from '@Controllers/subscription-usage.controller';
import { validateRequest } from '@Middlewares/auth.middleware';
import express from 'express';

const router = express.Router();

const SubscriptionUsageSchema = {
	subscriptionId: { type: 'string' },
	usageMetricId: { type: 'string' },
	usedAmount: { type: 'number', optional: true },
	usagePeriodStart: { type: 'string' },
	usagePeriodEnd: { type: 'string' },
};

router.post('/', validateRequest(SubscriptionUsageSchema), async (req, res) => {
	await SubscriptionUsageController.createUsage(req, res);
});

router.get('/', async (req, res) => {
	await SubscriptionUsageController.getUsages(req, res);
});

router.get('/:id', async (req, res) => {
	await SubscriptionUsageController.getUsageById(req, res);
});

router.put('/:id', validateRequest(SubscriptionUsageSchema), async (req, res) => {
	await SubscriptionUsageController.updateUsage(req, res);
});

router.delete('/:id', async (req, res) => {
	await SubscriptionUsageController.deleteUsage(req, res);
});

router.get('/subscription/:subscriptionId', async (req, res) => {
	await SubscriptionUsageController.getUsageBySubscription(req, res);
});

router.post('/:id/increment', async (req, res) => {
	await SubscriptionUsageController.incrementUsage(req, res);
});

router.post('/:id/reset', async (req, res) => {
	await SubscriptionUsageController.resetUsage(req, res);
});

export default router;
