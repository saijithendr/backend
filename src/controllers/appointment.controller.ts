import { Request, Response } from 'express';
import { RepositoryBase } from '@TypeOrmRepository/base.repository';
import { Appointment } from '@TypeOrmModels/appointment';
import { Between } from 'typeorm';

export default class AppointmentController {
	static async createAppointment(req: Request, res: Response) {
		try {
			const { tenantId, hospitalId, branchId, patientId, doctorId, appointmentDate, reason } = req.body;

			const appointment = new Appointment();
			appointment.tenantId = tenantId;
			appointment.hospitalId = hospitalId;
			appointment.branchId = branchId;
			appointment.patientId = patientId;
			appointment.doctorId = doctorId;
			appointment.appointmentDate = new Date(appointmentDate);
			appointment.status = 'scheduled';
			appointment.reason = reason;

			const saved = await RepositoryBase.save(Appointment, appointment);

			return res.status(201).json({ message: 'Appointment created', appointment: saved });
		} catch (error: any) {
			return res.status(500).json({ message: 'Failed to create appointment', error: error.message });
		}
	}

	static async getAppointments(req: Request, res: Response) {
		try {
			const { tenantId, patientId, doctorId, status, startDate, endDate, page = '1', limit = '10' } = req.query;

			const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
			const take = parseInt(limit as string);

			const where: any = { tenantId };

			if (patientId) where.patientId = patientId;
			if (doctorId) where.doctorId = doctorId;
			if (status) where.status = status;
			if (startDate && endDate) where.appointmentDate = Between(new Date(startDate as string), new Date(endDate as string));

			const appointments = await RepositoryBase.getRepository(Appointment).find({
				where,
				skip,
				take,
				order: { appointmentDate: 'ASC' },
			});

			return res.status(200).json({ data: appointments });
		} catch (error: any) {
			return res.status(500).json({ message: 'Failed to fetch appointments', error: error.message });
		}
	}

	static async getAppointmentById(req: Request, res: Response) {
		try {
			const { id } = req.params;
			const appointment = await RepositoryBase.getResourceById(Appointment, { id });

			if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

			return res.status(200).json({ appointment });
		} catch (error: any) {
			return res.status(500).json({ message: 'Failed to fetch appointment', error: error.message });
		}
	}

	static async updateAppointment(req: Request, res: Response) {
		try {
			const { id } = req.params;
			const { status, appointmentDate, reason } = req.body;

			let appointment = await RepositoryBase.getResourceById(Appointment, { id });
			if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

			appointment.status = status ?? appointment.status;
			appointment.appointmentDate = appointmentDate ? new Date(appointmentDate) : appointment.appointmentDate;
			appointment.reason = reason ?? appointment.reason;

			appointment = await RepositoryBase.update(Appointment, id, appointment);

			return res.status(200).json({ message: 'Appointment updated', appointment });
		} catch (error: any) {
			return res.status(500).json({ message: 'Failed to update appointment', error: error.message });
		}
	}

	static async cancelAppointment(req: Request, res: Response) {
		try {
			const { id } = req.params;

			let appointment = await RepositoryBase.getResourceById(Appointment, { id });
			if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

			appointment.status = 'cancelled';

			appointment = await RepositoryBase.update(Appointment, id, appointment);

			return res.status(200).json({ message: 'Appointment cancelled', appointment });
		} catch (error: any) {
			return res.status(500).json({ message: 'Failed to cancel appointment', error: error.message });
		}
	}
}
