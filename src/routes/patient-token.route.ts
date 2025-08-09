import PatientTokenController from '@Controllers/patient-token.controller';
import express from 'express';

const router = express.Router();

router.post('/', async (req, res) => {
	await PatientTokenController.createToken(req, res);
});

router.get('/', async (req, res) => {
	await PatientTokenController.listTokens(req, res);
});

router.put('/', async (req, res) => {
	await PatientTokenController.updateTokenStatus(req, res);
});

export default router;
