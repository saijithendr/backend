import PatientController from '@Controllers/patient.controller';
import { validateRequest } from '@Middlewares/auth.middleware';
import express from 'express';
const router = express.Router();

const PatientSchema = {
	firstName: { type: 'string' },
	lastName: { type: 'string' },
	dateOfBirth: { type: 'string' }, // ISO date string
	gender: { type: 'string', optional: true },
	contactNumber: { type: 'string', optional: true },
	email: { type: 'string', optional: true },
	address: { type: 'string', optional: true },
};

router.post('/', validateRequest(PatientSchema), async (req, res) => {
	await PatientController.createPatient(req, res);
});

router.get('/', async (req, res) => {
	await PatientController.getPatients(req, res);
});

router.get('/:id', async (req, res) => {
	await PatientController.getPatientById(req, res);
});

router.put('/:id', validateRequest(PatientSchema), async (req, res) => {
	await PatientController.updatePatient(req, res);
});

router.delete('/:id', async (req, res) => {
	await PatientController.deletePatient(req, res);
});

export default router;
