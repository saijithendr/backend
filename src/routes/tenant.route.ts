import TenantController from '@Controllers/tenant.controller';
import { validateRequest } from '@Middlewares/auth.middleware';
import express from 'express';
const router = express.Router();

// Request schema
const TenantSchema = {
	name: { type: 'string' },
	contactEmail: { type: 'string' },
	contactPhone: { type: 'string' },
};

router.post('/', validateRequest(TenantSchema), async (req, res) => {
	await TenantController.createTenant(req, res);
});

router.get('/', async (req, res) => {
	await TenantController.getTenants(req, res);
});

router.get('/:id', async (req, res) => {
	await TenantController.getTenantById(req, res);
});

router.put('/:id', validateRequest(TenantSchema), async (req, res) => {
	await TenantController.updateTenant(req, res);
});

router.delete('/:id', async (req, res) => {
	await TenantController.deleteTenant(req, res);
});

export default router;
