import HospitalBranchController from '@Controllers/hospital-branch.controller';
import { validateRequest } from '@Middlewares/auth.middleware';
import express from 'express';
const router = express.Router();

// Request schema
const HospitalBranchSchema = {
	hospitalId: { type: 'string', max: 64 },
	name: { type: 'string' },
	description: { type: 'string' },
	addressLine1: { type: 'string' },
	addressLine2: { type: 'string' },
	city: { type: 'string' },
	state: { type: 'string' },
	country: { type: 'string' },
	postalCode: { type: 'string' },
};

router.post('/', validateRequest(HospitalBranchSchema), async (req, res) => {
	await HospitalBranchController.createBranch(req, res);
});

router.get('/', async (req, res) => {
	await HospitalBranchController.getBranches(req, res);
});

router.get('/:id', async (req, res) => {
	await HospitalBranchController.getBranchById(req, res);
});

router.put('/:id', validateRequest(HospitalBranchSchema), async (req, res) => {
	await HospitalBranchController.updateBranch(req, res);
});

router.delete('/:id', async (req, res) => {
	await HospitalBranchController.deleteBranch(req, res);
});

export default router;
