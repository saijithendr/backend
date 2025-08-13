import PatientVisitController from '@Controllers/patient-visit.controller';
import { validateRequest } from '@Middlewares/auth.middleware';
import express from 'express';
const router = express.Router();

const PatientVisitSchema = {
	patientId: { type: 'string', max: 64 },
	hospitalId: { type: 'string', max: 64 },
	branchId: { type: 'string', max: 64, optional: true },
	doctorId: { type: 'string', max: 64, optional: true },
	visitDate: { type: 'string' }, // ISO date string
	reason: { type: 'string', optional: true },
	status: { type: 'string', optional: true }, // e.g. scheduled, completed, canceled
};

router.post('/', validateRequest(PatientVisitSchema), async (req, res) => {
	await PatientVisitController.createPatientVisit(req, res);
});

router.get('/', async (req, res) => {
	await PatientVisitController.getPatientVisits(req, res);
});

router.get('/:id', async (req, res) => {
	await PatientVisitController.getPatientVisitById(req, res);
});

router.put('/:id', validateRequest(PatientVisitSchema), async (req, res) => {
	await PatientVisitController.updatePatientVisit(req, res);
});

router.delete('/:id', async (req, res) => {
	await PatientVisitController.deletePatientVisit(req, res);
});

export default router;
