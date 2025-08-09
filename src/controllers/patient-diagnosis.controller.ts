import { Request, Response } from 'express';
import { RepositoryBase } from '@TypeOrmRepository/base.repository';
import { SystemHelper } from '@Utility/system-helper';
import { PatientDiagnosis } from '@TypeOrmModels/patient-diagnosis';

export default class PatientDiagnosisController {
	static async createDiagnosis(req: Request, res: Response) {
		try {
			const diagnosis = await RepositoryBase.save(PatientDiagnosis, req.body);
			return SystemHelper.sendResponse(req, res, 200, { diagnosis });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to create diagnosis', 'INTERNAL_ERROR', { errorMeta: err.message });
		}
	}

	static async getDiagnosisById(req: Request, res: Response) {
		try {
			const diagnosis = await RepositoryBase.getResourceById(PatientDiagnosis, { id: req.params.id });
			if (!diagnosis) return SystemHelper.throwError(req, res, 404, 'PatientDiagnosis not found', 'NOT_FOUND');
			return SystemHelper.sendResponse(req, res, 200, { diagnosis });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to fetch diagnosis', 'INTERNAL_ERROR', { errorMeta: err.message });
		}
	}

	static async getDiagnoses(req: Request, res: Response) {
		try {
			const page = parseInt(req.query.page as string) || 1;
			const limit = parseInt(req.query.limit as string) || 10;
			const skip = (page - 1) * limit;
			const diagnoses = await RepositoryBase.getResources(PatientDiagnosis, { skip, take: limit });
			return SystemHelper.sendResponse(req, res, 200, { page, limit, diagnoses });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to fetch diagnoses', 'INTERNAL_ERROR', { errorMeta: err.message });
		}
	}

	static async updateDiagnosis(req: Request, res: Response) {
		try {
			const id = req.params.id;
			let diagnosis = await RepositoryBase.getResourceById(PatientDiagnosis, { id });
			if (!diagnosis) return SystemHelper.throwError(req, res, 404, 'PatientDiagnosis not found', 'NOT_FOUND');

			Object.assign(diagnosis, req.body);
			diagnosis = await RepositoryBase.update(PatientDiagnosis, id, diagnosis);
			return SystemHelper.sendResponse(req, res, 200, { diagnosis });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to update diagnosis', 'INTERNAL_ERROR', { errorMeta: err.message });
		}
	}

	static async deleteDiagnosis(req: Request, res: Response) {
		try {
			const id = req.params.id;
			let diagnosis = await RepositoryBase.getResourceById(PatientDiagnosis, { id });
			if (!diagnosis) return SystemHelper.throwError(req, res, 404, 'PatientDiagnosis not found', 'NOT_FOUND');

			diagnosis.deleted = true;
			await RepositoryBase.update(PatientDiagnosis, id, diagnosis);
			return SystemHelper.sendResponse(req, res, 200, { message: 'PatientDiagnosis deleted successfully' });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to delete diagnosis', 'INTERNAL_ERROR', { errorMeta: err.message });
		}
	}
}
