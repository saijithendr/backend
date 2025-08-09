import PatientDiagnosisController from '@Controllers/patient-diagnosis.controller';
import Auth from '@Middlewares/auth.middleware';
import express from 'express';
const router = express.Router();

const DiagnosisSchema = {
	patientVisitId: { type: 'string', max: 64 },
	diagnosisDetails: { type: 'string' },
	doctorId: { type: 'string', max: 64, optional: true },
	notes: { type: 'string', optional: true },
};

router.post('/', new Auth(DiagnosisSchema).validate, async (req, res) => {
	await PatientDiagnosisController.createDiagnosis(req, res);
});

router.get('/', async (req, res) => {
	await PatientDiagnosisController.getDiagnoses(req, res);
});

router.get('/:id', async (req, res) => {
	await PatientDiagnosisController.getDiagnosisById(req, res);
});

router.put('/:id', new Auth(DiagnosisSchema).validate, async (req, res) => {
	await PatientDiagnosisController.updateDiagnosis(req, res);
});

router.delete('/:id', async (req, res) => {
	await PatientDiagnosisController.deleteDiagnosis(req, res);
});

export default router;
