import PatientLabReportController from '@Controllers/patient-lab-report.controller';
import { validateRequest } from '@Middlewares/auth.middleware';
import express from 'express';
const router = express.Router();

const LabReportSchema = {
	patientVisitId: { type: 'string', max: 64 },
	reportType: { type: 'string' },
	reportData: { type: 'string' }, // Could be a JSON string or URL to the report file
	labTechnicianId: { type: 'string', max: 64, optional: true },
	notes: { type: 'string', optional: true },
};

router.post('/', validateRequest(LabReportSchema), async (req, res) => {
	await PatientLabReportController.createLabReport(req, res);
});

router.get('/', async (req, res) => {
	await PatientLabReportController.getLabReports(req, res);
});

router.get('/:id', async (req, res) => {
	await PatientLabReportController.getLabReportById(req, res);
});

router.put('/:id', validateRequest(LabReportSchema), async (req, res) => {
	await PatientLabReportController.updateLabReport(req, res);
});

router.delete('/:id', async (req, res) => {
	await PatientLabReportController.deleteLabReport(req, res);
});

export default router;
