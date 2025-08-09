import { Request, Response } from 'express';
import { RepositoryBase } from '@TypeOrmRepository/base.repository';
import { PatientToken } from '@TypeOrmModels/patient-token';
import { Between, MoreThanOrEqual } from 'typeorm';
import { TokenStatus } from '@Utility/enums';

export default class PatientTokenController {
	static async createToken(req: Request, res: Response) {
		try {
			const { patientName, patientContact, hospitalBranchId, doctorId, appointmentTime } = req.body;

			// generate tokenNumber logic (simplified here)
			const today = new Date();
			today.setHours(0, 0, 0, 0);

			const tokensToday = await RepositoryBase.getResources(PatientToken, {
				where: {
					hospitalBranchId,
					createdAt: MoreThanOrEqual(today),
				},
			});
			const tokenNumber = (tokensToday.length ? Math.max(...tokensToday.map((t) => t.tokenNumber ?? 0)) : 0) + 1;

			const token = new PatientToken();
			token.patientName = patientName;
			token.patientContact = patientContact;
			token.hospitalBranchId = hospitalBranchId;
			token.doctorId = doctorId;
			token.appointmentTime = appointmentTime ? new Date(appointmentTime) : undefined;
			token.status = TokenStatus.WAITING;
			token.tokenNumber = tokenNumber;

			const savedToken = await RepositoryBase.save(PatientToken, token);

			return res.status(201).json({ token: savedToken });
		} catch (err: any) {
			return res.status(500).json({ message: 'Failed to create token', error: err.message });
		}
	}

	static async listTokens(req: Request, res: Response) {
		try {
			const { hospitalBranchId, status, date } = req.query;

			const where: any = {};
			if (hospitalBranchId) where.hospitalBranchId = hospitalBranchId;
			if (status) where.status = status;
			if (date) {
				const startDate = new Date(date as string);
				startDate.setHours(0, 0, 0, 0);
				const endDate = new Date(startDate);
				endDate.setHours(23, 59, 59, 999);
				where.createdAt = Between(startDate, endDate);
			}

			const tokens = await RepositoryBase.getResources(PatientToken, { where });

			return res.status(200).json({ tokens });
		} catch (err: any) {
			return res.status(500).json({ message: 'Failed to list tokens', error: err.message });
		}
	}

	static async updateTokenStatus(req: Request, res: Response) {
		try {
			const { id } = req.params;
			const { action } = req.body; // 'call', 'complete', 'cancel'

			const token = await RepositoryBase.getResourceById(PatientToken, { id });
			if (!token) return res.status(404).json({ message: 'Token not found' });

			switch (action) {
				case 'call':
					token.status = TokenStatus.CALLED;
					break;
				case 'complete':
					token.status = TokenStatus.COMPLETED;
					break;
				case 'cancel':
					token.status = TokenStatus.CANCELLED;
					break;
				default:
					return res.status(400).json({ message: 'Invalid action' });
			}

			const updatedToken = await RepositoryBase.update(PatientToken, id, token);

			return res.status(200).json({ token: updatedToken });
		} catch (err: any) {
			return res.status(500).json({ message: 'Failed to update token', error: err.message });
		}
	}
}
