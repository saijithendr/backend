import HospitalController from '@Controllers/hospital.controller';
import { authorize } from '@Middlewares/admin-auth.middleware';
import { validateRequest } from '@Middlewares/auth.middleware';
import { AdminUserRole } from '@Utility/enums';
import { PlatformAdminPermissionsList } from '@Utility/permissions-list';
import express from 'express';
const router = express.Router();

// Request schema
const HospitalSchema = {
	name: { type: 'string' },
	description: { type: 'string' },
	image: { type: 'string', optional: true },
};

router.post(
	'/',
	validateRequest(HospitalSchema),
	authorize({
		allowedRoles: [AdminUserRole.SUPER_ADMIN],
		requiredPermissions: [PlatformAdminPermissionsList.CREATE_HOSPITAL],
	}),
	async (req, res) => {
		await HospitalController.createHospital(req, res);
	},
);

router.get(
	'/',
	authorize({
		allowedRoles: [AdminUserRole.SUPER_ADMIN],
		requiredPermissions: [PlatformAdminPermissionsList.LIST_ALL_HOSPITALS],
	}),
	async (req, res) => {
		await HospitalController.getHospitals(req, res);
	},
);

router.get(
	'/:id',
	authorize({
		allowedRoles: [AdminUserRole.SUPER_ADMIN],
		requiredPermissions: [PlatformAdminPermissionsList.VIEW_HOSPITAL],
	}),
	async (req, res) => {
		await HospitalController.getHospitalById(req, res);
	},
);

router.put(
	'/:id',
	authorize({
		allowedRoles: [AdminUserRole.SUPER_ADMIN],
		requiredPermissions: [PlatformAdminPermissionsList.UPDATE_HOSPITAL],
	}),
	validateRequest(HospitalSchema),
	async (req, res) => {
		await HospitalController.updateHospital(req, res);
	},
);

router.delete(
	'/:id',
	authorize({
		allowedRoles: [AdminUserRole.SUPER_ADMIN],
		requiredPermissions: [PlatformAdminPermissionsList.DELETE_HOSPITAL],
	}),
	async (req, res) => {
		await HospitalController.deleteHospital(req, res);
	},
);

export default router;
