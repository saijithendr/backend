import { Hospital } from '@TypeOrmModels/hospital';
import { RepositoryBase } from '@TypeOrmRepository/base.repository';
import { SystemHelper } from '@Utility/system-helper';
import { Request, Response } from 'express';
import EventController from './event.controller';

export default class HospitalController {
	static async createHospital(req: Request, res: Response) {
		try {
			const { name, description, licenseNumber, tenantId, contactEmail, contactPhone } = req.body;

			// Check if hospital with same name exists under the same tenant
			const existingHospital = await RepositoryBase.getResourceById(Hospital, { name, tenant: { id: tenantId } });

			if (existingHospital) {
				return res.status(409).json({ message: 'Hospital with this name already exists for this tenant' });
			}

			let hospital = new Hospital();
			hospital.name = name;
			hospital.description = description;
			hospital.licenseNumber = licenseNumber;
			hospital.tenantId = tenantId;
			hospital.contactEmail = contactEmail;
			hospital.contactPhone = contactPhone;

			hospital = await RepositoryBase.save(Hospital, hospital);

			// Optional: Trigger event
			await EventController.createEvent({ eventType: 'hospital_creation', metaData: hospital });

			return SystemHelper.sendResponse(req, res, 200, { hospital });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to create hospital', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getHospitals(req: Request, res: Response) {
		try {
			const page = parseInt(req.query.page as string) || 1;
			const limit = parseInt(req.query.limit as string) || 10;
			const tenantId = req.query.tenantId as string; // filter by tenant if provided
			const skip = (page - 1) * limit;

			// Build query options with tenant filter and soft delete = false
			const where: any = { deleted: false };
			if (tenantId) where.tenant = { id: tenantId };

			const hospitals = await RepositoryBase.getResources(Hospital, {
				skip,
				take: limit,
				where,
			});

			return SystemHelper.sendResponse(req, res, 200, { page, limit, data: hospitals });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch hospitals', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getHospitalById(req: Request, res: Response) {
		try {
			const { id } = req.params;
			const hospital = await RepositoryBase.getResourceById(Hospital, { id, deleted: false });

			if (!hospital) {
				return SystemHelper.throwError(req, res, 404, 'Hospital not found', 'NOT_FOUND', { errorMeta: id });
			}
			return SystemHelper.sendResponse(req, res, 200, { hospital });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch hospital', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async updateHospital(req: Request, res: Response) {
		try {
			const { id } = req.params;
			const { name, description, licenseNumber } = req.body;

			let hospital = await RepositoryBase.getResourceById(Hospital, { id, deleted: false });
			if (!hospital) return res.status(404).json({ message: 'Hospital not found' });

			hospital.name = name ?? hospital.name;
			hospital.description = description ?? hospital.description;
			hospital.licenseNumber = licenseNumber ?? hospital.licenseNumber;

			hospital = await RepositoryBase.update(Hospital, id, hospital);
			return SystemHelper.sendResponse(req, res, 200, { hospital });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to update hospital', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async deleteHospital(req: Request, res: Response) {
		try {
			const { id } = req.params;

			const hospital = await RepositoryBase.getResourceById(Hospital, { id, deleted: false });
			if (!hospital) return res.status(404).json({ message: 'Hospital not found' });

			hospital.deleted = true;

			await RepositoryBase.update(Hospital, id, hospital);
			return SystemHelper.sendResponse(req, res, 200, { message: 'Hospital deleted successfully' });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to delete hospital', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}
}
