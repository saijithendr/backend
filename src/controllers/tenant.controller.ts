import { Tenant } from '@TypeOrmModels/tenant';
import { RepositoryBase } from '@TypeOrmRepository/base.repository';
import { SystemHelper } from '@Utility/system-helper';
import { Request, Response } from 'express';
import EventController from './event.controller';
import { EmailVerificationStatus, MobileVerificationStatus } from '@Utility/enums';
import { HRequest } from '@Utility/Interfaces/system.interface';
import { Constants } from '@Utility/constants';

export default class TenantController {
	static async createTenant(req: Request, res: Response) {
		const request = req as HRequest;

		try {
			const { name, contactEmail, contactPhone } = req.body;

			// Check if tenant with same name exists
			const existingTenant = await RepositoryBase.getResourceById(Tenant, { name: name, deleted: false });

			if (existingTenant) {
				return res.status(409).json({ message: 'Tenant with this name already exists' });
			}

			let tenant = new Tenant();
			tenant.name = name;
			tenant.contactEmail = contactEmail;
			tenant.contactPhone = contactPhone;
			tenant.emailVerificationStatus = EmailVerificationStatus.InProgress;
			tenant.mobileVerificationStatus = MobileVerificationStatus.InProgress;
			tenant = await RepositoryBase.save(Tenant, tenant);

			await EventController.createEvent({
				userId: request.metaInfo.userId,
				eventType: Constants.EventTypes.TENANT_ADMIN_CREATED,
				metaData: tenant,
			});

			return SystemHelper.sendResponse(req, res, 200, { tenant });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 404, 'Failed to create tenant', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getTenants(req: Request, res: Response) {
		try {
			const page = parseInt(req.query.page as string) || 1;
			const limit = parseInt(req.query.limit as string) || 10;
			const skip = (page - 1) * limit;

			const tenants = await RepositoryBase.getResources(Tenant, { skip, take: limit });

			return SystemHelper.sendResponse(req, res, 200, { page, limit, data: tenants });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 404, 'Failed to fetch tenants', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getTenantById(req: Request, res: Response) {
		try {
			const { id } = req.params;
			const tenant = await RepositoryBase.getResourceById(Tenant, { id });

			if (!tenant) {
				return SystemHelper.throwError(req, res, 404, 'Tenant not found', 'INVALID_REQUEST', { errorMeta: id });
			}
			return SystemHelper.sendResponse(req, res, 200, { tenant });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 404, 'Failed to fetch tenants', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async updateTenant(req: Request, res: Response) {
		try {
			const { id } = req.params;
			const { name, contactEmail, contactPhone } = req.body;

			let tenant = await RepositoryBase.getResourceById(Tenant, { id: id });
			if (!tenant) return res.status(404).json({ message: 'Tenant not found' });

			tenant.name = name ?? tenant.name;
			tenant.contactEmail = contactEmail ?? tenant.contactEmail;
			tenant.contactPhone = contactPhone ?? tenant.contactPhone;

			tenant = await RepositoryBase.update(Tenant, id, tenant);
			return SystemHelper.sendResponse(req, res, 200, { tenant });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 404, 'Failed to update tenants', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async deleteTenant(req: Request, res: Response) {
		try {
			const { id } = req.params;

			const tenant = await RepositoryBase.getResourceById(Tenant, { id });
			if (!tenant) return res.status(404).json({ message: 'Tenant not found' });

			tenant.deleted = true;

			// TODO: tenant deletion is not straight forward, PII info should be deleted
			// audit data has to stay inside the application for 3 or 5 years

			await RepositoryBase.update(Tenant, id, tenant);
			return SystemHelper.sendResponse(req, res, 200, { message: 'Tenant deleted successfully' });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 404, 'Failed to delete tenant', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}
}
