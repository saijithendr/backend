import { Request, Response } from 'express';
import { Permission } from '@TypeOrmModels/permission';
import { RepositoryBase } from '@TypeOrmRepository/base.repository';
import { SystemHelper } from '@Utility/system-helper';

export default class PermissionsController {
	static async createPermission(req: Request, res: Response) {
		try {
			const { code, description } = req.body;

			const existing = await RepositoryBase.getResourceById(Permission, { code });
			if (existing) return res.status(409).json({ message: 'Permission code already exists' });

			let permission = new Permission();
			permission.code = code;
			permission.description = description;

			permission = await RepositoryBase.save(Permission, permission);
			return SystemHelper.sendResponse(req, res, 201, { permission });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to create permission', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getPermissions(req: Request, res: Response) {
		try {
			const permissions = await RepositoryBase.getResources(Permission);
			return SystemHelper.sendResponse(req, res, 200, { permissions });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch permissions', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getPermissionById(req: Request, res: Response) {
		try {
			const { id } = req.params;
			const permission = await RepositoryBase.getResourceById(Permission, { id });
			if (!permission) return SystemHelper.throwError(req, res, 404, 'Permission not found', 'NOT_FOUND');
			return SystemHelper.sendResponse(req, res, 200, { permission });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch permission', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async updatePermission(req: Request, res: Response) {
		try {
			const { id } = req.params;
			const { code, description } = req.body;

			let permission = await RepositoryBase.getResourceById(Permission, { id });
			if (!permission) return SystemHelper.throwError(req, res, 404, 'Permission not found', 'NOT_FOUND');

			permission.code = code ?? permission.code;
			permission.description = description ?? permission.description;

			permission = await RepositoryBase.update(Permission, id, permission);
			return SystemHelper.sendResponse(req, res, 200, { permission });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to update permission', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async deletePermission(req: Request, res: Response) {
		try {
			const { id } = req.params;
			let permission = await RepositoryBase.getResourceById(Permission, { id });
			if (!permission) return SystemHelper.throwError(req, res, 404, 'Permission not found', 'NOT_FOUND');

			permission.deleted = true;
			await RepositoryBase.update(Permission, id, permission);

			return SystemHelper.sendResponse(req, res, 200, { message: 'Permission deleted successfully' });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to delete permission', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}
}
