import { Request, Response } from 'express';
import { RepositoryBase } from '@TypeOrmRepository/base.repository';
import { SystemHelper } from '@Utility/system-helper';
import { PatientLabReport } from '@TypeOrmModels/patient-lab-report';

export default class PatientLabReportController {
	static async createLabReport(req: Request, res: Response) {
		try {
			const report = await RepositoryBase.save(PatientLabReport, req.body);
			return SystemHelper.sendResponse(req, res, 200, { report });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to create lab report', 'INTERNAL_ERROR', { errorMeta: err.message });
		}
	}

	static async getLabReportById(req: Request, res: Response) {
		try {
			const report = await RepositoryBase.getResourceById(PatientLabReport, { id: req.params.id });
			if (!report) return SystemHelper.throwError(req, res, 404, 'Lab report not found', 'NOT_FOUND');
			return SystemHelper.sendResponse(req, res, 200, { report });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to fetch lab report', 'INTERNAL_ERROR', { errorMeta: err.message });
		}
	}

	static async getLabReports(req: Request, res: Response) {
		try {
			const page = parseInt(req.query.page as string) || 1;
			const limit = parseInt(req.query.limit as string) || 10;
			const skip = (page - 1) * limit;
			const reports = await RepositoryBase.getResources(PatientLabReport, { skip, take: limit });
			return SystemHelper.sendResponse(req, res, 200, { page, limit, reports });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to fetch lab reports', 'INTERNAL_ERROR', { errorMeta: err.message });
		}
	}

	static async updateLabReport(req: Request, res: Response) {
		try {
			const id = req.params.id;
			let report = await RepositoryBase.getResourceById(PatientLabReport, { id });
			if (!report) return SystemHelper.throwError(req, res, 404, 'Lab report not found', 'NOT_FOUND');

			Object.assign(report, req.body);
			report = await RepositoryBase.update(PatientLabReport, id, report);
			return SystemHelper.sendResponse(req, res, 200, { report });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to update lab report', 'INTERNAL_ERROR', { errorMeta: err.message });
		}
	}

	static async deleteLabReport(req: Request, res: Response) {
		try {
			const id = req.params.id;
			let report = await RepositoryBase.getResourceById(PatientLabReport, { id });
			if (!report) return SystemHelper.throwError(req, res, 404, 'Lab report not found', 'NOT_FOUND');

			report.deleted = true;
			await RepositoryBase.update(PatientLabReport, id, report);
			return SystemHelper.sendResponse(req, res, 200, { message: 'Lab report deleted successfully' });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to delete lab report', 'INTERNAL_ERROR', { errorMeta: err.message });
		}
	}
}
