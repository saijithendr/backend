import { Request, Response } from 'express';
import { RepositoryBase } from '@TypeOrmRepository/base.repository';
import { SystemHelper } from '@Utility/system-helper';
import { PatientPrescription } from '@TypeOrmModels/patient-prescription';

export default class PatientPrescriptionController {
	static async createPrescription(req: Request, res: Response) {
		try {
			const prescription = await RepositoryBase.save(PatientPrescription, req.body);
			return SystemHelper.sendResponse(req, res, 200, { prescription });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to create prescription', 'INTERNAL_ERROR', { errorMeta: err.message });
		}
	}

	static async getPrescriptionById(req: Request, res: Response) {
		try {
			const prescription = await RepositoryBase.getResourceById(PatientPrescription, { id: req.params.id });
			if (!prescription) return SystemHelper.throwError(req, res, 404, 'PatientPrescription not found', 'NOT_FOUND');
			return SystemHelper.sendResponse(req, res, 200, { prescription });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to fetch prescription', 'INTERNAL_ERROR', { errorMeta: err.message });
		}
	}

	static async getPrescriptions(req: Request, res: Response) {
		try {
			const page = parseInt(req.query.page as string) || 1;
			const limit = parseInt(req.query.limit as string) || 10;
			const skip = (page - 1) * limit;
			const prescriptions = await RepositoryBase.getResources(PatientPrescription, { skip, take: limit });
			return SystemHelper.sendResponse(req, res, 200, { page, limit, prescriptions });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to fetch prescriptions', 'INTERNAL_ERROR', { errorMeta: err.message });
		}
	}

	static async updatePrescription(req: Request, res: Response) {
		try {
			const id = req.params.id;
			let prescription = await RepositoryBase.getResourceById(PatientPrescription, { id });
			if (!prescription) return SystemHelper.throwError(req, res, 404, 'PatientPrescription not found', 'NOT_FOUND');

			Object.assign(prescription, req.body);
			prescription = await RepositoryBase.update(PatientPrescription, id, prescription);
			return SystemHelper.sendResponse(req, res, 200, { prescription });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to update prescription', 'INTERNAL_ERROR', { errorMeta: err.message });
		}
	}

	static async deletePrescription(req: Request, res: Response) {
		try {
			const id = req.params.id;
			let prescription = await RepositoryBase.getResourceById(PatientPrescription, { id });
			if (!prescription) return SystemHelper.throwError(req, res, 404, 'PatientPrescription not found', 'NOT_FOUND');

			prescription.deleted = true;
			await RepositoryBase.update(PatientPrescription, id, prescription);
			return SystemHelper.sendResponse(req, res, 200, { message: 'PatientPrescription deleted successfully' });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to delete prescription', 'INTERNAL_ERROR', { errorMeta: err.message });
		}
	}
}
