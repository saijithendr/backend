import { Request, Response } from 'express';
import { RepositoryBase } from '@TypeOrmRepository/base.repository';
import { AdminUser } from '@TypeOrmModels/admin-user';
import { AdminUserSession } from '@TypeOrmModels/admin-user-session';
import { SystemHelper } from '@Utility/system-helper';
import { generateJwtToken } from '@Utility/jwt-helper';
import { AdminUserStatus } from '@Utility/enums';

export default class AdminAuthController {
	static async register(req: Request, res: Response) {
		try {
			const { tenantId, name, email, password } = req.body;

			if (!tenantId || !name || !email || !password) {
				return SystemHelper.throwError(req, res, 400, 'Missing required fields', 'INVALID_REQUEST');
			}

			// Check email uniqueness within tenant
			const existingUser = await RepositoryBase.getResourceById(AdminUser, { tenantId, email });
			if (existingUser) {
				return SystemHelper.throwError(req, res, 409, 'Email already registered', 'CONFLICT');
			}

			const adminUser = new AdminUser();
			adminUser.tenantId = tenantId;
			adminUser.name = name;
			adminUser.email = email;
			// await adminUser.setPassword(password);
			adminUser.status = AdminUserStatus.ACTIVE;

			const savedUser = await RepositoryBase.save(AdminUser, adminUser);
			return SystemHelper.sendResponse(req, res, 201, { user: { id: savedUser.id, name: savedUser.name, email: savedUser.email } });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Registration failed', 'SERVER_ERROR', { errorMeta: err.message });
		}
	}

	static async login(req: Request, res: Response) {
		try {
			const { email, password, tenantId } = req.body;

			if (!email || !password || !tenantId) {
				return SystemHelper.throwError(req, res, 400, 'Missing required fields', 'INVALID_REQUEST');
			}

			const user = await RepositoryBase.getResourceById(AdminUser, { email, tenantId });
			if (!user) {
				return SystemHelper.throwError(req, res, 401, 'Invalid credentials', 'UNAUTHORIZED');
			}

			if (user.status !== 'active') {
				return SystemHelper.throwError(req, res, 403, 'Account suspended', 'FORBIDDEN');
			}

			// const validPassword = await user.validatePassword(password);
			// if (!validPassword) {
			// 	return SystemHelper.throwError(req, res, 401, 'Invalid credentials', 'UNAUTHORIZED');
			// }

			// Create a session record
			const session = new AdminUserSession();
			session.adminUserId = user.id;
			session.loginAt = new Date();
			session.ipAddress = req.ip;
			session.userAgent = req.headers['user-agent'] || '';
			// session.valid = true;
			await RepositoryBase.save(AdminUserSession, session);

			user.lastLogin = new Date();
			await RepositoryBase.update(AdminUser, user.id, user);

			// Generate JWT token (include sessionId to revoke if needed)
			const token = generateJwtToken({ userId: user.id, sessionId: session.id, tenantId: user.tenantId });

			return SystemHelper.sendResponse(req, res, 200, { token, user: { id: user.id, name: user.name, email: user.email } });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Login failed', 'SERVER_ERROR', { errorMeta: err.message });
		}
	}

	static async logout(req: Request, res: Response) {
		try {
			// Expect token to be decoded and sessionId extracted from middleware (see below)
			const sessionId = (req as any).sessionId;
			if (!sessionId) {
				return SystemHelper.throwError(req, res, 401, 'Not authenticated', 'UNAUTHORIZED');
			}

			const session = await RepositoryBase.getResourceById(AdminUserSession, { id: sessionId, valid: true });
			if (!session) {
				return SystemHelper.throwError(req, res, 401, 'Invalid session', 'UNAUTHORIZED');
			}

			session.logoutAt = new Date();
			// session.valid = false;
			await RepositoryBase.update(AdminUserSession, session.id, session);

			return SystemHelper.sendResponse(req, res, 200, { message: 'Logged out successfully' });
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Logout failed', 'SERVER_ERROR', { errorMeta: err.message });
		}
	}
}
