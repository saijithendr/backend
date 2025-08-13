import PatientPrescriptionController from '@Controllers/patient-prescription.controller';
import { validateRequest } from '@Middlewares/auth.middleware';
import express from 'express';
const router = express.Router();

const PrescriptionSchema = {
	patientVisitId: { type: 'string', max: 64 },
	medications: { type: 'array', items: { type: 'string' } },
	doctorId: { type: 'string', max: 64, optional: true },
	instructions: { type: 'string', optional: true },
	duration: { type: 'string', optional: true }, // e.g. '5 days'
};

router.post('/', validateRequest(PrescriptionSchema), async (req, res) => {
	await PatientPrescriptionController.createPrescription(req, res);
});

router.get('/', async (req, res) => {
	await PatientPrescriptionController.getPrescriptions(req, res);
});

router.get('/:id', async (req, res) => {
	await PatientPrescriptionController.getPrescriptionById(req, res);
});

router.put('/:id', validateRequest(PrescriptionSchema), async (req, res) => {
	await PatientPrescriptionController.updatePrescription(req, res);
});

router.delete('/:id', async (req, res) => {
	await PatientPrescriptionController.deletePrescription(req, res);
});

export default router;
