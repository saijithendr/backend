import { Request, Response } from 'express';
import { RepositoryBase } from '@TypeOrmRepository/base.repository';
import { AdminUser } from '@TypeOrmModels/admin-user';
import { AdminUserSession } from '@TypeOrmModels/admin-user-session';
import { SystemHelper } from '@Utility/system-helper';
import { generateJwtToken } from '@Utility/jwt-helper';
import { AdminUserRole, AdminUserStatus, SessionStatus } from '@Utility/enums';
import { AdminUserAccess } from '@TypeOrmModels/admin-user-access';
import { Constants } from '@Utility/constants';
import { Messages } from '@Utility/messages';
import { AdminRole } from '@TypeOrmModels/admin-role';
import { AdminAuthRepository } from '@TypeOrmRepository/admin-auth.repository';
import { EncryptTransformer } from '@Helpers/encryption/transformer';
import { PlatformAdminPermissionsList, PlatformPermissionsList } from '@Utility/permissions-list';

export default class AdminAuthController {
	static async register(req: Request, res: Response) {
		try {
			const { name, email, role, password, confirmPassword } = req.body;

			if (password != confirmPassword) {
				return SystemHelper.throwError(req, res, 400, Messages.PASSWORD_MISMATCH, Constants.ErrorCodes.BAD_REQUEST_PARAMS);
			}

			const existingUser = await RepositoryBase.getResource(AdminUser, { where: { email: email.toLowerCase() } });

			if (existingUser) {
				return SystemHelper.throwError(req, res, 409, Messages.EMAIL_ALREADY_REGISTERED, Constants.ErrorCodes.BAD_REQUEST_PARAMS);
			}

			let adminUser = new AdminUser();
			adminUser.name = name;
			adminUser.email = email.toLowerCase();
			adminUser.status = AdminUserStatus.ACTIVE;
			adminUser = await RepositoryBase.save(AdminUser, adminUser);

			// admin user access
			let adminUserAccess = new AdminUserAccess();
			adminUserAccess.adminUserId = adminUser.id;
			adminUserAccess.password = await SystemHelper.hashValue(password);
			adminUserAccess.passwordLastUpdatedAt = new Date();
			adminUserAccess = await RepositoryBase.save(AdminUserAccess, adminUserAccess);

			let permissions: string[] = [];

			// map permissions based on roles
			if (role == AdminUserRole.SUPER_ADMIN) {
				permissions = Object.values({ ...PlatformAdminPermissionsList, ...PlatformPermissionsList });
			}

			// admin user role
			let adminUserRole = new AdminRole();
			adminUserRole.adminUserId = adminUser.id;
			adminUserRole.name = role;
			adminUserRole.permissions = permissions;
			adminUserRole = await RepositoryBase.save(AdminRole, adminUserRole);

			return SystemHelper.sendResponse(req, res, 201, {
				user: {
					id: adminUser.id,
					name: adminUser.name,
					email: adminUser.email,
					roleId: adminUserRole.id,
					roleName: adminUserRole.name,
				},
			});
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Registration failed', Constants.ErrorCodes.SERVICE_ERROR, { errorMeta: err.message });
		}
	}

	static async login(req: Request, res: Response) {
		try {
			const { email, password } = req.body;
			const encryptedEmail: string = new EncryptTransformer().to(email.toLowerCase()) || '';

			const user: any = await AdminAuthRepository.getUserInfo(encryptedEmail);

			// TODO: decrypt from query
			user.email = new EncryptTransformer().from(user.email) || '';

			if (!user) {
				return SystemHelper.throwError(req, res, 401, 'Invalid credentials', Constants.ErrorCodes.UNAUTHORIZED);
			}

			if (user.status !== AdminUserStatus.ACTIVE) {
				return SystemHelper.throwError(req, res, 403, 'Account suspended', Constants.ErrorCodes.FORBIDDEN);
			}

			const validPassword = await SystemHelper.compareHashValue(password, user.password);

			if (!validPassword) {
				return SystemHelper.throwError(req, res, 401, 'Invalid credentials', Constants.ErrorCodes.UNAUTHORIZED);
			}

			// TODO: add user sessions-policy conditions

			// Create a session record
			let session = new AdminUserSession();
			session.adminUserId = user.id;
			session.loginAt = new Date();
			session.ipAddress = req.ip || '';
			session.userAgent = req.headers['user-agent'] || '';
			session.expiresAt = new Date(new Date().getTime() + 6 * 60 * 60 * 1000); // 6 hours
			session = await RepositoryBase.save(AdminUserSession, session);

			await RepositoryBase.update(AdminUser, user.id, { lastLogin: new Date() });
			const token = generateJwtToken({ userId: user.id, sessionId: session.id, roleName: user.roleName, roleId: user.roleId });

			// TODO: send required permissions for role, If planed
			return SystemHelper.sendResponse(req, res, 200, {
				token,
				user: { id: user.id, name: user.name, email: user.email, permissions: user.permissions },
			});
		} catch (err: any) {
			return SystemHelper.throwError(req, res, 500, 'Login failed', Constants.ErrorCodes.SERVICE_ERROR, { errorMeta: err.message });
		}
	}

	static async logout(req: Request, res: Response) {
		try {
			// Expect token to be decoded and sessionId extracted from middleware (see below)
			const sessionId = (req as any).sessionId;
			if (!sessionId) {
				return SystemHelper.throwError(req, res, 401, 'Not authenticated', 'UNAUTHORIZED');
			}

			const session = await RepositoryBase.getResource(AdminUserSession, { where: { id: sessionId, status: SessionStatus.Active } });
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
