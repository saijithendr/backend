import HospitalController from '@Controllers/hospital.controller';
import { validateRequest } from '@Middlewares/auth.middleware';
import express from 'express';
const router = express.Router();

// Request schema
const HospitalSchema = {
	name: { type: 'string' },
	description: { type: 'string' },
	image: { type: 'string', optional: true },
};

router.post('/', validateRequest(HospitalSchema), async (req, res) => {
	await HospitalController.createHospital(req, res);
});

router.get('/', async (req, res) => {
	await HospitalController.getHospitals(req, res);
});

router.get('/:id', async (req, res) => {
	await HospitalController.getHospitalById(req, res);
});

router.put('/:id', validateRequest(HospitalSchema), async (req, res) => {
	await HospitalController.updateHospital(req, res);
});

router.delete('/:id', async (req, res) => {
	await HospitalController.deleteHospital(req, res);
});

export default router;
