import UserAccessController from '@Controllers/user-access.controller';
import { auth } from '@Middlewares/auth.middleware';
import express from 'express';

const router = express.Router();

const UserAccessSchema = {
	tenantId: { type: 'string' },
	userId: { type: 'string' },
	roleId: { type: 'string' },
	hospitalId: { type: 'string', optional: true },
	branchId: { type: 'string', optional: true },
};

router.post('/', auth(UserAccessSchema), async (req, res) => {
	await UserAccessController.assignAccess(req, res);
});

router.get('/', async (req, res) => {
	await UserAccessController.getUserAccesses(req, res);
});

router.get('/:id', async (req, res) => {
	await UserAccessController.getUserAccessById(req, res);
});

router.put('/:id', auth(UserAccessSchema), async (req, res) => {
	await UserAccessController.updateUserAccess(req, res);
});

router.delete('/:id', async (req, res) => {
	await UserAccessController.deleteUserAccess(req, res);
});

export default router;
