import { Request, Response } from 'express';
import { RepositoryBase } from '@TypeOrmRepository/base.repository';
import { SystemHelper } from '@Utility/system-helper';
import { SubscriptionLimit } from '@TypeOrmModels/subscription-limit';

export default class SubscriptionLimitController {
	static async createLimit(req: Request, res: Response) {
		try {
			const { planId, usageMetricId, maxAllowed } = req.body;

			let limit = new SubscriptionLimit();
			limit.planId = planId;
			limit.usageMetricId = usageMetricId;
			limit.maxAllowed = maxAllowed;

			limit = await RepositoryBase.save(SubscriptionLimit, limit);
			return SystemHelper.sendResponse(req, res, 201, { limit });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to create limit', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getLimits(req: Request, res: Response) {
		try {
			const { planId } = req.query;
			const where: any = {};
			if (planId) where.planId = planId;

			const limits = await RepositoryBase.getResources(SubscriptionLimit, { where });
			return SystemHelper.sendResponse(req, res, 200, { limits });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch limits', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getLimitById(req: Request, res: Response) {
		try {
			const { id } = req.params;
			const limit = await RepositoryBase.getResourceById(SubscriptionLimit, id);
			if (!limit) return SystemHelper.throwError(req, res, 404, 'Limit not found', 'NOT_FOUND');
			return SystemHelper.sendResponse(req, res, 200, { limit });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch limit', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async updateLimit(req: Request, res: Response) {
		try {
			const { id } = req.params;
			let limit = await RepositoryBase.getResourceById(SubscriptionLimit, id);
			if (!limit) return SystemHelper.throwError(req, res, 404, 'Limit not found', 'NOT_FOUND');

			Object.assign(limit, req.body);
			limit = await RepositoryBase.update(SubscriptionLimit, id, limit);
			return SystemHelper.sendResponse(req, res, 200, { limit });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to update limit', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async deleteLimit(req: Request, res: Response) {
		try {
			const { id } = req.params;
			let limit = await RepositoryBase.getResourceById(SubscriptionLimit, id);
			if (!limit) return SystemHelper.throwError(req, res, 404, 'Limit not found', 'NOT_FOUND');

			limit.deleted = true;
			await RepositoryBase.update(SubscriptionLimit, id, limit);
			return SystemHelper.sendResponse(req, res, 200, { message: 'Limit deleted successfully' });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to delete limit', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getLimitsByPlan(req: Request, res: Response) {
		try {
			const { planId } = req.params;
			const limits = await RepositoryBase.getResources(SubscriptionLimit, { where: { planId } });
			return SystemHelper.sendResponse(req, res, 200, { limits });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch limits by plan', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async updateMetricLimit(req: Request, res: Response) {
		try {
			const { id } = req.params;
			const { maxAllowed } = req.body;

			let limit = await RepositoryBase.getResourceById(SubscriptionLimit, id);
			if (!limit) {
				return SystemHelper.throwError(req, res, 404, 'Limit not found', 'NOT_FOUND');
			}

			limit.maxAllowed = maxAllowed;
			await RepositoryBase.update(SubscriptionLimit, id, limit);

			return SystemHelper.sendResponse(req, res, 200, { limit });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to update metric limit', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}
}
