import AppointmentController from '@Controllers/appointment.controller';
import { validateRequest } from '@Middlewares/auth.middleware';
import express from 'express';

const router = express.Router();

const AppointmentSchema = {
	tenantId: { type: 'string' },
	hospitalId: { type: 'string' },
	branchId: { type: 'string' },
	patientId: { type: 'string' },
	doctorId: { type: 'string' },
	appointmentDate: { type: 'string', format: 'date-time' },
	reason: { type: 'string', optional: true },
	status: { type: 'string', enum: ['scheduled', 'completed', 'cancelled', 'no-show'], optional: true },
};

router.post('/', validateRequest(AppointmentSchema), async (req, res) => {
	await AppointmentController.createAppointment(req, res);
});

router.get('/', async (req, res) => {
	await AppointmentController.getAppointments(req, res);
});

router.get('/:id', async (req, res) => {
	await AppointmentController.getAppointmentById(req, res);
});

router.put('/:id', validateRequest(AppointmentSchema), async (req, res) => {
	await AppointmentController.updateAppointment(req, res);
});

router.delete('/:id', async (req, res) => {
	await AppointmentController.cancelAppointment(req, res);
});

export default router;
