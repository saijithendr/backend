import { Request, Response } from 'express';
import { PatientVisit } from '@TypeOrmModels/patient-visit';
import { RepositoryBase } from '@TypeOrmRepository/base.repository';
import { SystemHelper } from '@Utility/system-helper';

export default class PatientVisitController {
	static async createPatientVisit(req: Request, res: Response) {
		try {
			const visit = await RepositoryBase.save(PatientVisit, req.body);
			return SystemHelper.sendResponse(req, res, 200, { visit });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to create patient visit', 'INTERNAL_ERROR', { errorMeta: err.message });
		}
	}

	static async getPatientVisitById(req: Request, res: Response) {
		try {
			const visit = await RepositoryBase.getResourceById(PatientVisit, { id: req.params.id });
			if (!visit) return SystemHelper.throwError(req, res, 404, 'Patient visit not found', 'NOT_FOUND');
			return SystemHelper.sendResponse(req, res, 200, { visit });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to fetch patient visit', 'INTERNAL_ERROR', { errorMeta: err.message });
		}
	}

	static async getPatientVisits(req: Request, res: Response) {
		try {
			const page = parseInt(req.query.page as string) || 1;
			const limit = parseInt(req.query.limit as string) || 10;
			const skip = (page - 1) * limit;
			const visits = await RepositoryBase.getResources(PatientVisit, { skip, take: limit });
			return SystemHelper.sendResponse(req, res, 200, { page, limit, visits });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to fetch patient visits', 'INTERNAL_ERROR', { errorMeta: err.message });
		}
	}

	static async updatePatientVisit(req: Request, res: Response) {
		try {
			const id = req.params.id;
			let visit = await RepositoryBase.getResourceById(PatientVisit, { id });
			if (!visit) return SystemHelper.throwError(req, res, 404, 'Patient visit not found', 'NOT_FOUND');

			Object.assign(visit, req.body);
			visit = await RepositoryBase.update(PatientVisit, id, visit);
			return SystemHelper.sendResponse(req, res, 200, { visit });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to update patient visit', 'INTERNAL_ERROR', { errorMeta: err.message });
		}
	}

	static async deletePatientVisit(req: Request, res: Response) {
		try {
			const id = req.params.id;
			let visit = await RepositoryBase.getResourceById(PatientVisit, { id });
			if (!visit) return SystemHelper.throwError(req, res, 404, 'Patient visit not found', 'NOT_FOUND');

			visit.deleted = true;
			await RepositoryBase.update(PatientVisit, id, visit);
			return SystemHelper.sendResponse(req, res, 200, { message: 'Patient visit deleted successfully' });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to delete patient visit', 'INTERNAL_ERROR', { errorMeta: err.message });
		}
	}
}
