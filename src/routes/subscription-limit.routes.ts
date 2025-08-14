import SubscriptionLimitController from '@Controllers/subscription-limit.controller';
import { validateRequest } from '@Middlewares/auth.middleware';
import express from 'express';

const router = express.Router();

const SubscriptionLimitSchema = {
	planId: { type: 'string' },
	usageMetricId: { type: 'string' },
	maxAllowed: { type: 'number' },
};

router.post('/', validateRequest(SubscriptionLimitSchema), async (req, res) => {
	await SubscriptionLimitController.createLimit(req, res);
});

router.get('/', async (req, res) => {
	await SubscriptionLimitController.getLimits(req, res);
});

router.get('/:id', async (req, res) => {
	await SubscriptionLimitController.getLimitById(req, res);
});

router.put('/:id', validateRequest(SubscriptionLimitSchema), async (req, res) => {
	await SubscriptionLimitController.updateLimit(req, res);
});

router.delete('/:id', async (req, res) => {
	await SubscriptionLimitController.deleteLimit(req, res);
});

// ✅ Extra: Get limits by plan
router.get('/plan/:planId', async (req, res) => {
	await SubscriptionLimitController.getLimitsByPlan(req, res);
});

// ✅ Extra: Update a single metric limit
router.put('/:id/metric', async (req, res) => {
	await SubscriptionLimitController.updateMetricLimit(req, res);
});

export default router;
