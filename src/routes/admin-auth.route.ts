import AdminAuthController from '@Controllers/admin-auth.controller';
import { authorize } from '@Middlewares/admin-auth.middleware';
import { validateRequest } from '@Middlewares/auth.middleware';
import { AdminUserRole } from '@Utility/enums';
import { PlatformAdminPermissionsList } from '@Utility/permissions-list';
import express from 'express';
import { AdminUserLoginSchema, AdminUserRegSchema } from 'src/service-helpers/schema/admin-auth.schema';

const router = express.Router();

router.post(
	'/register',
	validateRequest(AdminUserRegSchema),
	authorize({
		allowedRoles: [AdminUserRole.SUPER_ADMIN],
		requiredPermissions: [PlatformAdminPermissionsList.CREATE_ADMIN_USER],
	}),
	async (req: any, res) => {
		await AdminAuthController.register(req, res);
	},
);

router.post('/login', validateRequest(AdminUserLoginSchema), async (req, res) => {
	await AdminAuthController.login(req, res);
});

export default router;
