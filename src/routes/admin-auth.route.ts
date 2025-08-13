import AdminAuthController from '@Controllers/admin-auth.controller';
import { authorize } from '@Middlewares/admin-auth.middleware';
import { auth } from '@Middlewares/auth.middleware';
import { AdminUserRole } from '@Utility/enums';
import express from 'express';
import { AdminUserLoginSchema, AdminUserRegSchema } from 'src/service-helpers/schema/admin-auth.schema';

const router = express.Router();

router.post(
	'/register',
	auth(AdminUserRegSchema),
	authorize({ userType: AdminUserRole.SUPER_ADMIN, allowedRoles: [], requiredPermissions: ['VIEW_RECORDS'] }),
	async (req: any, res) => {
		await AdminAuthController.register(req, res);
	},
);

router.post('/login', auth(AdminUserLoginSchema), async (req, res) => {
	await AdminAuthController.login(req, res);
});

export default router;
