import { Request, Response } from 'express';
import { Role } from '@TypeOrmModels/role';
import { RepositoryBase } from '@TypeOrmRepository/base.repository';
import { SystemHelper } from '@Utility/system-helper';

export default class RoleController {
	static async createRole(req: Request, res: Response) {
		try {
			const { tenantId, name, description, permissions } = req.body;

			// Check if role with same name exists for tenant
			const existing = await RepositoryBase.getResourceById(Role, { tenantId, name });
			if (existing) return res.status(409).json({ message: 'Role name already exists for this tenant' });

			let role = new Role();
			role.tenantId = tenantId;
			role.name = name;
			role.description = description;
			role.permissions = permissions || [];

			role = await RepositoryBase.save(Role, role);
			return SystemHelper.sendResponse(req, res, 201, { role });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to create role', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getRoles(req: Request, res: Response) {
		try {
			const { tenantId } = req.query;
			if (!tenantId) return SystemHelper.throwError(req, res, 400, 'tenantId query param required', 'INVALID_REQUEST');

			const roles = await RepositoryBase.getResources(Role, { where: { tenantId: tenantId as string, deleted: false } });
			return SystemHelper.sendResponse(req, res, 200, { roles });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch roles', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getRoleById(req: Request, res: Response) {
		try {
			const { id } = req.params;
			const role = await RepositoryBase.getResourceById(Role, { id });
			if (!role) return SystemHelper.throwError(req, res, 404, 'Role not found', 'NOT_FOUND');
			return SystemHelper.sendResponse(req, res, 200, { role });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch role', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async updateRole(req: Request, res: Response) {
		try {
			const { id } = req.params;
			const { name, description, permissions } = req.body;

			let role = await RepositoryBase.getResourceById(Role, { id });
			if (!role) return SystemHelper.throwError(req, res, 404, 'Role not found', 'NOT_FOUND');

			role.name = name ?? role.name;
			role.description = description ?? role.description;
			role.permissions = permissions ?? role.permissions;

			role = await RepositoryBase.update(Role, id, role);
			return SystemHelper.sendResponse(req, res, 200, { role });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to update role', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async deleteRole(req: Request, res: Response) {
		try {
			const { id } = req.params;
			let role = await RepositoryBase.getResourceById(Role, { id });
			if (!role) return SystemHelper.throwError(req, res, 404, 'Role not found', 'NOT_FOUND');

			role.deleted = true;
			await RepositoryBase.update(Role, id, role);

			return SystemHelper.sendResponse(req, res, 200, { message: 'Role deleted successfully' });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to delete role', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}
}
