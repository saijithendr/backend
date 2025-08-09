import { Request, Response } from 'express';
import { RepositoryBase } from '@TypeOrmRepository/base.repository';
import { SystemHelper } from '@Utility/system-helper';
import { HospitalBranch } from '@TypeOrmModels/hospital-branch';

export default class HospitalBranchController {
	// Create a new hospital branch
	static async createBranch(req: Request, res: Response) {
		try {
			let branch = new HospitalBranch();
			Object.assign(branch, req.body);

			branch = await RepositoryBase.save(HospitalBranch, branch);
			return SystemHelper.sendResponse(req, res, 200, { branch });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to create branch', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	// Get list of branches with pagination, optional tenant or hospital filter
	static async getBranches(req: Request, res: Response) {
		try {
			const page = parseInt(req.query.page as string) || 1;
			const limit = parseInt(req.query.limit as string) || 10;
			const skip = (page - 1) * limit;

			const filters: any = { deleted: false };
			if (req.query.tenantId) filters.tenantId = req.query.tenantId;
			if (req.query.hospitalId) filters.hospital = { id: req.query.hospitalId };

			const branches = await RepositoryBase.getResources(HospitalBranch, {
				skip,
				take: limit,
				where: filters,
				relations: ['hospital'],
			});
			return SystemHelper.sendResponse(req, res, 200, { page, limit, data: branches });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch branches', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	// Get branch by id with hospital info
	static async getBranchById(req: Request, res: Response) {
		try {
			const { id } = req.params;

			const branch = await RepositoryBase.getResourceById(HospitalBranch, {
				id,
				deleted: false,
			});
			if (!branch) {
				return SystemHelper.throwError(req, res, 404, 'Branch not found', 'NOT_FOUND', { errorMeta: id });
			}
			return SystemHelper.sendResponse(req, res, 200, { branch });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch branch', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	// Update branch general info
	static async updateBranch(req: Request, res: Response) {
		try {
			const { id } = req.params;
			let branch = await RepositoryBase.getResourceById(HospitalBranch, { id, deleted: false });
			if (!branch) return SystemHelper.throwError(req, res, 404, 'Branch not found', 'NOT_FOUND');

			Object.assign(branch, req.body);

			branch = await RepositoryBase.update(HospitalBranch, id, branch);
			return SystemHelper.sendResponse(req, res, 200, { branch });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to update branch', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	// Delete branch (soft delete)
	static async deleteBranch(req: Request, res: Response) {
		try {
			const { id } = req.params;
			const branch = await RepositoryBase.getResourceById(HospitalBranch, { id, deleted: false });
			if (!branch) return SystemHelper.throwError(req, res, 404, 'Branch not found', 'NOT_FOUND');

			branch.deleted = true;
			await RepositoryBase.update(HospitalBranch, id, branch);

			return SystemHelper.sendResponse(req, res, 200, { message: 'Branch deleted successfully' });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to delete branch', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	// Activate branch
	static async activateBranch(req: Request, res: Response) {
		try {
			const { id } = req.params;
			let branch = await RepositoryBase.getResourceById(HospitalBranch, { id, deleted: false });
			if (!branch) return SystemHelper.throwError(req, res, 404, 'Branch not found', 'NOT_FOUND');

			branch.isActive = true;
			branch = await RepositoryBase.update(HospitalBranch, id, branch);

			return SystemHelper.sendResponse(req, res, 200, { branch });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to activate branch', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	// Deactivate branch
	static async deactivateBranch(req: Request, res: Response) {
		try {
			const { id } = req.params;
			let branch = await RepositoryBase.getResourceById(HospitalBranch, { id, deleted: false });
			if (!branch) return SystemHelper.throwError(req, res, 404, 'Branch not found', 'NOT_FOUND');

			branch.isActive = false;
			branch = await RepositoryBase.update(HospitalBranch, id, branch);

			return SystemHelper.sendResponse(req, res, 200, { branch });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to deactivate branch', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	// Search branches by name or location
	static async searchBranches(req: Request, res: Response) {
		try {
			const { name, city, state, postalCode } = req.query;

			const filters: any = { deleted: false };
			if (name) filters.name = String(name);
			if (city) filters.city = String(city);
			if (state) filters.state = String(state);
			if (postalCode) filters.postalCode = String(postalCode);

			const branches = await RepositoryBase.getResources(HospitalBranch, {
				where: filters,
				take: 50,
				relations: ['hospital'],
			});

			return SystemHelper.sendResponse(req, res, 200, { data: branches });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to search branches', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	// Count branches under a hospital
	static async countBranches(req: Request, res: Response) {
		try {
			const { hospitalId } = req.params;

			const count = await RepositoryBase.getRepository(HospitalBranch).count({
				where: { hospital: { id: hospitalId }, deleted: false },
			});

			return SystemHelper.sendResponse(req, res, 200, { count });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to count branches', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	// Get branches by tenant
	static async getBranchesByTenant(req: Request, res: Response) {
		try {
			const { tenantId } = req.params;

			const branches = await RepositoryBase.getResources(HospitalBranch, {
				where: { tenantId, deleted: false },
				relations: ['hospital'],
			});

			return SystemHelper.sendResponse(req, res, 200, { data: branches });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to fetch branches by tenant', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}

	// Update branch address only
	static async updateBranchAddress(req: Request, res: Response) {
		try {
			const { id } = req.params;
			const { addressLine1, addressLine2, city, state, country, postalCode } = req.body;

			let branch = await RepositoryBase.getResourceById(HospitalBranch, { id, deleted: false });
			if (!branch) return SystemHelper.throwError(req, res, 404, 'Branch not found', 'NOT_FOUND');

			branch.addressLine1 = addressLine1 ?? branch.addressLine1;
			branch.addressLine2 = addressLine2 ?? branch.addressLine2;
			branch.city = city ?? branch.city;
			branch.state = state ?? branch.state;
			branch.country = country ?? branch.country;
			branch.postalCode = postalCode ?? branch.postalCode;

			branch = await RepositoryBase.update(HospitalBranch, id, branch);
			return SystemHelper.sendResponse(req, res, 200, { branch });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 400, 'Failed to update branch address', 'INVALID_REQUEST', { errorMeta: err.message });
		}
	}
}
