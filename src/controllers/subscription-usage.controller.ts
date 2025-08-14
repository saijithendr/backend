import { Request, Response } from 'express';
import { SubscriptionUsage } from '@TypeOrmModels/subscription-usage';
import { RepositoryBase } from '@TypeOrmRepository/base.repository';
import { SystemHelper } from '@Utility/system-helper';

export default class SubscriptionUsageController {
	static async createUsage(req: Request, res: Response) {
		try {
			const { subscriptionId, usageMetricId, usedAmount, usagePeriodStart, usagePeriodEnd } = req.body;

			let usage = new SubscriptionUsage();
			usage.subscriptionId = subscriptionId;
			usage.usageMetricId = usageMetricId;
			usage.usedAmount = usedAmount || 0;
			usage.usagePeriodStart = usagePeriodStart;
			usage.usagePeriodEnd = usagePeriodEnd;

			usage = await RepositoryBase.save(SubscriptionUsage, usage);
			return SystemHelper.sendResponse(req, res, 201, { usage });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to create usage', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getUsages(req: Request, res: Response) {
		try {
			const { subscriptionId, usageMetricId } = req.query;
			const where: any = {};
			if (subscriptionId) where.subscriptionId = subscriptionId;
			if (usageMetricId) where.usageMetricId = usageMetricId;

			const usages = await RepositoryBase.getResources(SubscriptionUsage, { where });
			return SystemHelper.sendResponse(req, res, 200, { usages });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch usages', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getUsageById(req: Request, res: Response) {
		try {
			const { id } = req.params;
			const usage = await RepositoryBase.getResourceById(SubscriptionUsage, id);
			if (!usage) return SystemHelper.throwError(req, res, 404, 'Usage not found', 'NOT_FOUND');
			return SystemHelper.sendResponse(req, res, 200, { usage });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch usage', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async updateUsage(req: Request, res: Response) {
		try {
			const { id } = req.params;
			let usage = await RepositoryBase.getResourceById(SubscriptionUsage, id);
			if (!usage) return SystemHelper.throwError(req, res, 404, 'Usage not found', 'NOT_FOUND');

			Object.assign(usage, req.body);
			usage = await RepositoryBase.update(SubscriptionUsage, id, usage);
			return SystemHelper.sendResponse(req, res, 200, { usage });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to update usage', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async deleteUsage(req: Request, res: Response) {
		try {
			const { id } = req.params;
			let usage = await RepositoryBase.getResourceById(SubscriptionUsage, id);
			if (!usage) return SystemHelper.throwError(req, res, 404, 'Usage not found', 'NOT_FOUND');

			usage.deleted = true;
			await RepositoryBase.update(SubscriptionUsage, id, usage);
			return SystemHelper.sendResponse(req, res, 200, { message: 'Usage deleted successfully' });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to delete usage', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getUsageBySubscription(req: Request, res: Response) {
		try {
			const { subscriptionId } = req.query;
			if (!subscriptionId) return SystemHelper.throwError(req, res, 400, 'subscriptionId is required', 'INVALID_REQUEST');

			const usage = await RepositoryBase.getResources(SubscriptionUsage, { where: { subscriptionId: subscriptionId as string } });
			return SystemHelper.sendResponse(req, res, 200, { usage });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch subscription usage', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async resetUsage(req: Request, res: Response) {
		try {
			const { subscriptionId, usageMetricId } = req.body;
			if (!subscriptionId || !usageMetricId) {
				return SystemHelper.throwError(req, res, 400, 'subscriptionId and usageMetricId are required', 'INVALID_REQUEST');
			}

			let usage = await RepositoryBase.getResource(SubscriptionUsage, { where: { subscriptionId, usageMetricId } });
			if (!usage) return SystemHelper.throwError(req, res, 404, 'Usage record not found', 'NOT_FOUND');

			usage.usedAmount = 0;
			await RepositoryBase.update(SubscriptionUsage, usage.id, usage);
			return SystemHelper.sendResponse(req, res, 200, { message: 'Usage reset successfully' });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to reset usage', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async incrementUsage(req: Request, res: Response) {
		try {
			const { id } = req.params; // subscriptionId
			const { usageMetricId, amount } = req.body;

			if (!usageMetricId || !amount) {
				return SystemHelper.throwError(req, res, 400, 'usageMetricId and amount are required', 'INVALID_REQUEST');
			}

			let usage = await RepositoryBase.getResource(SubscriptionUsage, {
				where: { subscriptionId: id, usageMetricId },
			});

			if (!usage) {
				// Create a new usage record if none exists
				usage = await RepositoryBase.save(SubscriptionUsage, {
					subscriptionId: id,
					usageMetricId,
					usedAmount: amount,
				});
			} else {
				usage.usedAmount += amount;
				await RepositoryBase.update(SubscriptionUsage, usage.id, usage);
			}

			return SystemHelper.sendResponse(req, res, 200, { usage });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to increment usage', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}
}
