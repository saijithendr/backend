import { Request, Response } from 'express';
import { UserAccess } from '@TypeOrmModels/user-access';
import { RepositoryBase } from '@TypeOrmRepository/base.repository';
import { SystemHelper } from '@Utility/system-helper';

export default class UserAccessController {
	static async assignAccess(req: Request, res: Response) {
		try {
			const { tenantId, userId, roleId, hospitalId, branchId } = req.body;

			// Check if mapping exists already
			const existing = await RepositoryBase.getResource(UserAccess, {
				where: {
					tenantId,
					userId,
					roleId,
					hospitalId,
					branchId,
				},
			});

			if (existing) return res.status(409).json({ message: 'UserAccess mapping already exists' });

			let access = new UserAccess();
			access.tenantId = tenantId;
			access.userId = userId;
			access.roleId = roleId;
			access.hospitalId = hospitalId;
			access.branchId = branchId;

			access = await RepositoryBase.save(UserAccess, access);
			return SystemHelper.sendResponse(req, res, 201, { access });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to assign user access', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getUserAccesses(req: Request, res: Response) {
		try {
			const { tenantId, userId, roleId, hospitalId, branchId } = req.query;

			// Build dynamic where clause with provided filters
			const whereClause: any = { deleted: false };
			if (tenantId) whereClause.tenantId = tenantId;
			if (userId) whereClause.userId = userId;
			if (roleId) whereClause.roleId = roleId;
			if (hospitalId) whereClause.hospitalId = hospitalId;
			if (branchId) whereClause.branchId = branchId;

			const accesses = await RepositoryBase.getResources(UserAccess, { where: whereClause });
			return SystemHelper.sendResponse(req, res, 200, { accesses });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch user accesses', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async getUserAccessById(req: Request, res: Response) {
		try {
			const { id } = req.params;
			const access = await RepositoryBase.getResourceById(UserAccess, id);
			if (!access) return SystemHelper.throwError(req, res, 404, 'User access not found', 'NOT_FOUND');
			return SystemHelper.sendResponse(req, res, 200, { access });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch user access', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async updateUserAccess(req: Request, res: Response) {
		try {
			const { id } = req.params;
			const { roleId, hospitalId, branchId } = req.body;

			let access = await RepositoryBase.getResourceById(UserAccess, id);
			if (!access) return SystemHelper.throwError(req, res, 404, 'User access not found', 'NOT_FOUND');

			access.roleId = roleId ?? access.roleId;
			access.hospitalId = hospitalId ?? access.hospitalId;
			access.branchId = branchId ?? access.branchId;

			access = await RepositoryBase.update(UserAccess, id, access);
			return SystemHelper.sendResponse(req, res, 200, { access });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to update user access', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	static async deleteUserAccess(req: Request, res: Response) {
		try {
			const { id } = req.params;
			let access = await RepositoryBase.getResourceById(UserAccess, id);
			if (!access) return SystemHelper.throwError(req, res, 404, 'User access not found', 'NOT_FOUND');

			access.deleted = true;
			await RepositoryBase.update(UserAccess, id, access);

			return SystemHelper.sendResponse(req, res, 200, { message: 'User access deleted successfully' });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to delete user access', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}
}
