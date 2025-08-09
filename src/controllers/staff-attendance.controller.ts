import { Request, Response } from 'express';
import { StaffAttendance } from '@TypeOrmModels/staff-attendance';
import { RepositoryBase } from '@TypeOrmRepository/base.repository';
import { SystemHelper } from '@Utility/system-helper';

export default class StaffAttendanceController {
	static async createAttendance(req: Request, res: Response) {
		try {
			const { userId, branchId, attendanceDate, checkInTime, checkOutTime, status, notes } = req.body;

			let attendance = new StaffAttendance();
			attendance.userId = userId;
			attendance.branchId = branchId;
			attendance.attendanceDate = attendanceDate;
			attendance.checkInTime = checkInTime;
			attendance.checkOutTime = checkOutTime;
			attendance.status = status ?? 'present';
			attendance.notes = notes;

			attendance = await RepositoryBase.save(StaffAttendance, attendance);
			return SystemHelper.sendResponse(req, res, 200, { attendance });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to record attendance', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getAttendances(req: Request, res: Response) {
		try {
			const page = parseInt(req.query.page as string) || 1;
			const limit = parseInt(req.query.limit as string) || 10;
			const skip = (page - 1) * limit;

			const attendances = await RepositoryBase.getResources(StaffAttendance, { skip, take: limit });
			return SystemHelper.sendResponse(req, res, 200, { page, limit, data: attendances });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to fetch attendance records', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getAttendanceById(req: Request, res: Response) {
		try {
			const { id } = req.params;
			const attendance = await RepositoryBase.getResourceById(StaffAttendance, { id });
			if (!attendance) return SystemHelper.throwError(req, res, 404, 'Attendance record not found', 'NOT_FOUND');
			return SystemHelper.sendResponse(req, res, 200, { attendance });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to fetch attendance record', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async updateAttendance(req: Request, res: Response) {
		try {
			const { id } = req.params;
			let attendance = await RepositoryBase.getResourceById(StaffAttendance, { id });
			if (!attendance) return SystemHelper.throwError(req, res, 404, 'Attendance record not found', 'NOT_FOUND');

			const { checkInTime, checkOutTime, status, notes } = req.body;
			attendance.checkInTime = checkInTime ?? attendance.checkInTime;
			attendance.checkOutTime = checkOutTime ?? attendance.checkOutTime;
			attendance.status = status ?? attendance.status;
			attendance.notes = notes ?? attendance.notes;

			attendance = await RepositoryBase.update(StaffAttendance, id, attendance);
			return SystemHelper.sendResponse(req, res, 200, { attendance });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to update attendance record', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async deleteAttendance(req: Request, res: Response) {
		try {
			const { id } = req.params;
			const attendance = await RepositoryBase.getResourceById(StaffAttendance, { id });
			if (!attendance) return SystemHelper.throwError(req, res, 404, 'Attendance record not found', 'NOT_FOUND');

			attendance.deleted = true;
			await RepositoryBase.update(StaffAttendance, id, attendance);
			return SystemHelper.sendResponse(req, res, 200, { message: 'Attendance record deleted successfully' });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Failed to delete attendance record', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}
}
