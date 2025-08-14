import SubscriptionPlanController from '@Controllers/subscription-plan.controller';
import { validateRequest } from '@Middlewares/auth.middleware';
import express from 'express';

const router = express.Router();

const SubscriptionPlanSchema = {
	name: { type: 'string' },
	description: { type: 'string', optional: true },
	price: { type: 'number' },
	planType: { type: 'string' },
	billingCycle: { type: 'string' },
	features: { type: 'object', optional: true },
	createdForHospitalId: { type: 'string', optional: true },
};

router.post('/', validateRequest(SubscriptionPlanSchema), async (req, res) => {
	await SubscriptionPlanController.createPlan(req, res);
});

router.get('/', async (req, res) => {
	await SubscriptionPlanController.getPlans(req, res);
});

router.get('/:id', async (req, res) => {
	await SubscriptionPlanController.getPlanById(req, res);
});

router.put('/:id', validateRequest(SubscriptionPlanSchema), async (req, res) => {
	await SubscriptionPlanController.updatePlan(req, res);
});

router.delete('/:id', async (req, res) => {
	await SubscriptionPlanController.deletePlan(req, res);
});

// ✅ Extra: Get plans by type
router.get('/type/:planType', async (req, res) => {
	await SubscriptionPlanController.getPlansByType(req, res);
});

// ✅ Extra: Duplicate a plan
router.post('/:id/duplicate', async (req, res) => {
	await SubscriptionPlanController.duplicatePlan(req, res);
});

export default router;
