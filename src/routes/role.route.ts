import RoleController from '@Controllers/role.controller';
import Auth from '@Middlewares/auth.middleware';
import express from 'express';

const router = express.Router();

const RoleSchema = {
	tenantId: { type: 'string' },
	name: { type: 'string' },
	description: { type: 'string' },
	permissions: { type: 'array', items: { type: 'string' }, optional: true },
};

router.post('/', new Auth(RoleSchema).validate, async (req, res) => {
	await RoleController.createRole(req, res);
});

router.get('/', async (req, res) => {
	await RoleController.getRoles(req, res);
});

router.get('/:id', async (req, res) => {
	await RoleController.getRoleById(req, res);
});

router.put('/:id', new Auth(RoleSchema).validate, async (req, res) => {
	await RoleController.updateRole(req, res);
});

router.delete('/:id', async (req, res) => {
	await RoleController.deleteRole(req, res);
});

export default router;
