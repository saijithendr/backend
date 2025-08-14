import { Request, Response } from 'express';
import { SubscriptionPlan } from '@TypeOrmModels/subscription-plan';
import { RepositoryBase } from '@TypeOrmRepository/base.repository';
import { SystemHelper } from '@Utility/system-helper';
import { SubscriptionLimit } from '@TypeOrmModels/subscription-limit';
import { SubscriptionPlanType } from '@Utility/enums';

export default class SubscriptionPlanController {
	static async createPlan(req: Request, res: Response) {
		try {
			const { name, description, price, planType, billingCycle, features, createdForHospitalId } = req.body;

			const existing = await RepositoryBase.getResource(SubscriptionPlan, { where: { name } });
			if (existing) return res.status(409).json({ message: 'Plan name already exists' });

			let plan = new SubscriptionPlan();
			plan.name = name;
			plan.description = description;
			plan.price = price;
			plan.planType = planType;
			plan.billingCycle = billingCycle;
			plan.features = features || {};
			plan.createdForHospitalId = createdForHospitalId;

			plan = await RepositoryBase.save(SubscriptionPlan, plan);
			return SystemHelper.sendResponse(req, res, 201, { plan });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to create plan', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getPlans(req: Request, res: Response) {
		try {
			const { createdForHospitalId } = req.query;
			const where: any = {};

			if (createdForHospitalId) where.createdForHospitalId = createdForHospitalId;

			const plans = await RepositoryBase.getResources(SubscriptionPlan, { where });
			return SystemHelper.sendResponse(req, res, 200, { plans });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch plans', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getPlanById(req: Request, res: Response) {
		try {
			const { id } = req.params;
			const plan = await RepositoryBase.getResourceById(SubscriptionPlan, id);
			if (!plan) return SystemHelper.throwError(req, res, 404, 'Plan not found', 'NOT_FOUND');
			return SystemHelper.sendResponse(req, res, 200, { plan });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch plan', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async updatePlan(req: Request, res: Response) {
		try {
			const { id } = req.params;
			let plan = await RepositoryBase.getResourceById(SubscriptionPlan, id);
			if (!plan) return SystemHelper.throwError(req, res, 404, 'Plan not found', 'NOT_FOUND');

			Object.assign(plan, req.body);
			plan = await RepositoryBase.update(SubscriptionPlan, id, plan);
			return SystemHelper.sendResponse(req, res, 200, { plan });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to update plan', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async deletePlan(req: Request, res: Response) {
		try {
			const { id } = req.params;
			let plan = await RepositoryBase.getResourceById(SubscriptionPlan, id);
			if (!plan) return SystemHelper.throwError(req, res, 404, 'Plan not found', 'NOT_FOUND');

			plan.deleted = true;
			await RepositoryBase.update(SubscriptionPlan, id, plan);
			return SystemHelper.sendResponse(req, res, 200, { message: 'Plan deleted successfully' });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to delete plan', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getPlansByType(req: Request, res: Response) {
		try {
			const { planType } = req.query;

			if (!planType) return SystemHelper.throwError(req, res, 400, 'planType is required', 'INVALID_REQUEST');

			const plans = await RepositoryBase.getResources(SubscriptionPlan, { where: { planType: planType as SubscriptionPlanType } });
			return SystemHelper.sendResponse(req, res, 200, { plans });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch plans', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getPlansByHospital(req: Request, res: Response) {
		try {
			const { hospitalId } = req.query;
			if (!hospitalId) return SystemHelper.throwError(req, res, 400, 'hospitalId is required', 'INVALID_REQUEST');

			const plans = await RepositoryBase.getResources(SubscriptionPlan, { where: { createdForHospitalId: hospitalId as string } });
			return SystemHelper.sendResponse(req, res, 200, { plans });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch hospital-specific plans', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async duplicatePlan(req: Request, res: Response) {
		try {
			const { id } = req.params;
			const plan = await RepositoryBase.getResourceById(SubscriptionPlan, id);
			if (!plan) {
				return SystemHelper.throwError(req, res, 404, 'Plan not found', 'NOT_FOUND');
			}

			// Duplicate plan
			const newPlan = await RepositoryBase.save(SubscriptionPlan, {
				...plan,
				id: undefined, // Let DB assign new ID
				name: `${plan.name} (Copy)`,
			});

			// Duplicate limits for the plan
			const limits = await RepositoryBase.getResources(SubscriptionLimit, { where: { planId: id } });
			for (const limit of limits) {
				await RepositoryBase.save(SubscriptionLimit, {
					...limit,
					id: undefined,
					planId: newPlan.id,
				});
			}

			return SystemHelper.sendResponse(req, res, 201, { newPlan });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to duplicate plan', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}
}
