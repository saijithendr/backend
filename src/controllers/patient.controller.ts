import { Request, Response } from 'express';
import { RepositoryBase } from '@TypeOrmRepository/base.repository';
import { Patient } from '@TypeOrmModels/patient';
import { SystemHelper } from '@Utility/system-helper';

export default class PatientController {
	static async createPatient(req: Request, res: Response) {
		try {
			const patient = await RepositoryBase.save(Patient, req.body);
			return SystemHelper.sendResponse(req, res, 200, { patient });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to create patient', 'INTERNAL_ERROR', { errorMeta: err.message });
		}
	}

	static async getPatientById(req: Request, res: Response) {
		try {
			const patient = await RepositoryBase.getResourceById(Patient, { id: req.params.id });
			if (!patient) {
				return SystemHelper.throwError(req, res, 404, 'Patient not found', 'NOT_FOUND');
			}
			return SystemHelper.sendResponse(req, res, 200, { patient });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to fetch patient', 'INTERNAL_ERROR', { errorMeta: err.message });
		}
	}

	static async getPatients(req: Request, res: Response) {
		try {
			const page = parseInt(req.query.page as string) || 1;
			const limit = parseInt(req.query.limit as string) || 10;
			const skip = (page - 1) * limit;
			const patients = await RepositoryBase.getResources(Patient, { skip, take: limit });
			return SystemHelper.sendResponse(req, res, 200, { page, limit, patients });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to fetch patients', 'INTERNAL_ERROR', { errorMeta: err.message });
		}
	}

	static async updatePatient(req: Request, res: Response) {
		try {
			const id = req.params.id;
			let patient = await RepositoryBase.getResourceById(Patient, { id });
			if (!patient) return SystemHelper.throwError(req, res, 404, 'Patient not found', 'NOT_FOUND');

			Object.assign(patient, req.body);
			patient = await RepositoryBase.update(Patient, id, patient);
			return SystemHelper.sendResponse(req, res, 200, { patient });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to update patient', 'INTERNAL_ERROR', { errorMeta: err.message });
		}
	}

	static async deletePatient(req: Request, res: Response) {
		try {
			const id = req.params.id;
			let patient = await RepositoryBase.getResourceById(Patient, { id });
			if (!patient) return SystemHelper.throwError(req, res, 404, 'Patient not found', 'NOT_FOUND');

			patient.deleted = true;
			await RepositoryBase.update(Patient, id, patient);
			return SystemHelper.sendResponse(req, res, 200, { message: 'Patient deleted successfully' });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to delete patient', 'INTERNAL_ERROR', { errorMeta: err.message });
		}
	}
}
