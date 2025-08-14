import { Request, Response } from 'express';
import { Subscription } from '@TypeOrmModels/subscription';
import { RepositoryBase } from '@TypeOrmRepository/base.repository';
import { SystemHelper } from '@Utility/system-helper';
import { SubscriptionStatus } from '@Utility/enums';

export default class SubscriptionController {
	static async createSubscription(req: Request, res: Response) {
		try {
			const { tenantId, planId, hospitalId, branchId, startDate, trialEndsAt, endDate, status, usageStats, isTrial } = req.body;

			let subscription = new Subscription();
			subscription.tenantId = tenantId;
			subscription.planId = planId;
			subscription.hospitalId = hospitalId;
			subscription.branchId = branchId;
			subscription.startDate = startDate;
			subscription.trialEndsAt = trialEndsAt;
			subscription.endDate = endDate;
			subscription.status = status;
			subscription.usageStats = usageStats;
			subscription.isTrial = isTrial || false;

			subscription = await RepositoryBase.save(Subscription, subscription);
			return SystemHelper.sendResponse(req, res, 201, { subscription });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to create subscription', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getSubscriptions(req: Request, res: Response) {
		try {
			const { tenantId, hospitalId, status } = req.query;
			const where: any = {};
			if (tenantId) where.tenantId = tenantId;
			if (hospitalId) where.hospitalId = hospitalId;
			if (status) where.status = status;

			const subscriptions = await RepositoryBase.getResources(Subscription, { where });
			return SystemHelper.sendResponse(req, res, 200, { subscriptions });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch subscriptions', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getSubscriptionById(req: Request, res: Response) {
		try {
			const { id } = req.params;
			const subscription = await RepositoryBase.getResourceById(Subscription, id);
			if (!subscription) return SystemHelper.throwError(req, res, 404, 'Subscription not found', 'NOT_FOUND');
			return SystemHelper.sendResponse(req, res, 200, { subscription });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch subscription', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async updateSubscription(req: Request, res: Response) {
		try {
			const { id } = req.params;
			let subscription = await RepositoryBase.getResourceById(Subscription, id);
			if (!subscription) return SystemHelper.throwError(req, res, 404, 'Subscription not found', 'NOT_FOUND');

			Object.assign(subscription, req.body);
			subscription = await RepositoryBase.update(Subscription, id, subscription);
			return SystemHelper.sendResponse(req, res, 200, { subscription });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to update subscription', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async deleteSubscription(req: Request, res: Response) {
		try {
			const { id } = req.params;
			let subscription = await RepositoryBase.getResourceById(Subscription, id);
			if (!subscription) return SystemHelper.throwError(req, res, 404, 'Subscription not found', 'NOT_FOUND');

			subscription.deleted = true;
			await RepositoryBase.update(Subscription, id, subscription);
			return SystemHelper.sendResponse(req, res, 200, { message: 'Subscription deleted successfully' });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to delete subscription', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getActiveSubscriptions(req: Request, res: Response) {
		try {
			const { hospitalId, tenantId } = req.query;
			const where: any = { status: 'ACTIVE' };
			if (hospitalId) where.hospitalId = hospitalId;
			if (tenantId) where.tenantId = tenantId;

			const subscriptions = await RepositoryBase.getResources(Subscription, { where });
			return SystemHelper.sendResponse(req, res, 200, { subscriptions });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch active subscriptions', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async cancelSubscription(req: Request, res: Response) {
		try {
			const { id } = req.params;
			let subscription = await RepositoryBase.getResourceById(Subscription, id);
			if (!subscription) return SystemHelper.throwError(req, res, 404, 'Subscription not found', 'NOT_FOUND');

			subscription.status = 'CANCELLED' as any;
			await RepositoryBase.update(Subscription, id, subscription);
			return SystemHelper.sendResponse(req, res, 200, { message: 'Subscription cancelled successfully' });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to cancel subscription', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getSubscriptionUsage(req: Request, res: Response) {
		try {
			const { id } = req.params;
			const sql = `
				SELECT su.*, um.name as metricName
				FROM subscription_usage su
				JOIN usage_metric um ON um.id = su."usageMetricId"
				WHERE su."subscriptionId" = $1
				ORDER BY su."usagePeriodStart" DESC
			`;
			const usage = await RepositoryBase.runSql(sql, [id]);
			return SystemHelper.sendResponse(req, res, 200, { usage });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch subscription usage', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getActiveSubscriptionForTenant(req: Request, res: Response) {
		try {
			const { tenantId } = req.params;

			const subscription = await RepositoryBase.getResource(Subscription, {
				where: { tenantId, status: SubscriptionStatus.ACTIVE },
			});

			if (!subscription) {
				return SystemHelper.throwError(req, res, 404, 'No active subscription found for tenant', 'NOT_FOUND');
			}

			return SystemHelper.sendResponse(req, res, 200, { subscription });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch active subscription', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getUsageLimits(req: Request, res: Response) {
		try {
			const { id } = req.params; // subscriptionId

			// Join subscription -> plan -> limits -> metrics
			const sql = `
				SELECT sl.*, um.name AS metricName
				FROM subscription s
				JOIN subscription_plan sp ON sp.id = s."planId"
				JOIN subscription_limit sl ON sl."planId" = sp.id
				JOIN usage_metric um ON um.id = sl."usageMetricId"
				WHERE s.id = $1
				  AND s.deleted = false
				  AND sl.deleted = false
			`;
			const limits = await RepositoryBase.runSql(sql, [id]);
			return SystemHelper.sendResponse(req, res, 200, { limits });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch usage limits', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async activateSubscription(req: Request, res: Response) {
		try {
			const { id } = req.params;
			let subscription = await RepositoryBase.getResourceById(Subscription, id);
			if (!subscription) {
				return SystemHelper.throwError(req, res, 404, 'Subscription not found', 'NOT_FOUND');
			}
			subscription.status = 'ACTIVE' as any;
			await RepositoryBase.update(Subscription, id, subscription);
			return SystemHelper.sendResponse(req, res, 200, { message: 'Subscription activated successfully' });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to activate subscription', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}
}
