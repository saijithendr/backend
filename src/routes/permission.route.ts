import PermissionsController from '@Controllers/permission.controller';
import { auth } from '@Middlewares/auth.middleware';
import express from 'express';

const router = express.Router();

const PermissionSchema = {
	code: { type: 'string' },
	description: { type: 'string' },
};

router.post('/', auth(PermissionSchema), async (req, res) => {
	await PermissionsController.createPermission(req, res);
});

router.get('/', async (req, res) => {
	await PermissionsController.getPermissions(req, res);
});

router.get('/:id', async (req, res) => {
	await PermissionsController.getPermissionById(req, res);
});

router.put('/:id', auth(PermissionSchema), async (req, res) => {
	await PermissionsController.updatePermission(req, res);
});

router.delete('/:id', async (req, res) => {
	await PermissionsController.deletePermission(req, res);
});

export default router;
