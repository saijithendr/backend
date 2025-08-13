import StaffAttendanceController from '@Controllers/staff-attendance.controller';
import { validateRequest } from '@Middlewares/auth.middleware';
import express from 'express';
const router = express.Router();

const AttendanceSchema = {
	userId: { type: 'string' },
	branchId: { type: 'string' },
	attendanceDate: { type: 'string' }, // ISO date string YYYY-MM-DD
	checkInTime: { type: 'string', optional: true },
	checkOutTime: { type: 'string', optional: true },
	status: { type: 'string', optional: true },
	notes: { type: 'string', optional: true },
};

router.post('/', validateRequest(AttendanceSchema), async (req, res) => {
	await StaffAttendanceController.createAttendance(req, res);
});

router.get('/', async (req, res) => {
	await StaffAttendanceController.getAttendances(req, res);
});

router.get('/:id', async (req, res) => {
	await StaffAttendanceController.getAttendanceById(req, res);
});

router.put('/:id', validateRequest(AttendanceSchema), async (req, res) => {
	await StaffAttendanceController.updateAttendance(req, res);
});

router.delete('/:id', async (req, res) => {
	await StaffAttendanceController.deleteAttendance(req, res);
});

export default router;
