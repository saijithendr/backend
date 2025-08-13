import TenantController from '@Controllers/tenant.controller';
import { authorize } from '@Middlewares/admin-auth.middleware';
import { validateRequest } from '@Middlewares/auth.middleware';
import { AdminUserRole } from '@Utility/enums';
import { PlatformAdminPermissionsList } from '@Utility/permissions-list';
import express from 'express';
const router = express.Router();

// Request schema
const TenantSchema = {
	name: { type: 'string' },
	contactEmail: { type: 'string' },
	contactPhone: { type: 'string' },
};

router.post(
	'/',
	validateRequest(TenantSchema),
	authorize({
		allowedRoles: [AdminUserRole.SUPER_ADMIN],
		requiredPermissions: [PlatformAdminPermissionsList.CREATE_TENANT],
	}),
	async (req, res) => {
		await TenantController.createTenant(req, res);
	},
);

router.get(
	'/',
	validateRequest(TenantSchema),
	authorize({
		allowedRoles: [AdminUserRole.SUPER_ADMIN],
		requiredPermissions: [PlatformAdminPermissionsList.LIST_ALL_TENANTS],
	}),
	async (req, res) => {
		await TenantController.getTenants(req, res);
	},
);

router.get(
	'/:id',
	validateRequest(TenantSchema),
	authorize({
		allowedRoles: [AdminUserRole.SUPER_ADMIN],
		requiredPermissions: [PlatformAdminPermissionsList.VIEW_TENANT],
	}),
	async (req, res) => {
		await TenantController.getTenantById(req, res);
	},
);

router.put(
	'/:id',
	validateRequest(TenantSchema),
	authorize({
		allowedRoles: [AdminUserRole.SUPER_ADMIN],
		requiredPermissions: [PlatformAdminPermissionsList.UPDATE_TENANT],
	}),
	validateRequest(TenantSchema),
	async (req, res) => {
		await TenantController.updateTenant(req, res);
	},
);

router.delete(
	'/:id',
	validateRequest(TenantSchema),
	authorize({
		allowedRoles: [AdminUserRole.SUPER_ADMIN],
		requiredPermissions: [PlatformAdminPermissionsList.DELETE_TENANT],
	}),
	async (req, res) => {
		await TenantController.deleteTenant(req, res);
	},
);

export default router;
