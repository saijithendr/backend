import { Request, Response, NextFunction } from 'express';
import { RepositoryBase } from '@TypeOrmRepository/base.repository';
import { verifyJwtToken } from '@Utility/jwt-helper';

import { AdminUserSession } from '@TypeOrmModels/admin-user-session';
import { SessionStatus } from '@Utility/enums';
import { AdminRole } from '@TypeOrmModels/admin-role';

interface AuthorizeOptions {
	moduleType?: string[]; // hospital, hospital branch,
	allowedRoles?: string[];
	requiredPermissions?: string[];
}

export const authorize = (options: AuthorizeOptions) => {
	return async (req: any, res: Response, next: NextFunction): Promise<void> => {
		try {
			const authHeader = req.headers.authorization;
			if (!authHeader || !authHeader.startsWith('Bearer ')) {
				res.status(401).json({ message: 'Authorization token missing' });
				return;
			}

			const token = authHeader.split(' ')[1];
			const decoded = verifyJwtToken(token);

			if (!decoded || typeof decoded !== 'object' || !('sessionId' in decoded)) {
				res.status(401).json({ message: 'Invalid token' });
				return;
			}

			const sessionId = decoded.sessionId;
			const roleName = decoded.roleName;
			const roleId = decoded.roleId;

			const session = await RepositoryBase.getResourceById(AdminUserSession, { id: sessionId });

			if (!session) {
				res.status(401).json({ message: 'Session expired or invalidated' });
				return;
			}

			if (new Date() > session.expiresAt) {
				await RepositoryBase.update(AdminUserSession, sessionId, { status: SessionStatus.Expired });
				res.status(401).json({ message: 'Session expired, please login again.' });
				return;
			}

			req.metaInfo = { userId: '', tenantId: '', sessionId: '', userType: '', session: '' };
			req.metaInfo.userId = decoded.userId;
			req.metaInfo.tenantId = decoded.tenantId;
			req.metaInfo.sessionId = sessionId;
			req.metaInfo.session = session;

			// TODO: handle roles and permission
			const adminUserRole = await RepositoryBase.getResourceById(AdminRole, { id: roleId });

			if (!adminUserRole) {
				res.status(403).json({ message: 'Unauthorized Access' });
			}

			if (options.allowedRoles && options.allowedRoles.length > 0) {
				const hasRole = options.allowedRoles.some((role) => roleName.toLowerCase() == role.toLowerCase());

				if (!hasRole) {
					res.status(403).json({ message: 'Forbidden - insufficient role' });
					return;
				}
			}

			if (options.requiredPermissions && options.requiredPermissions.length > 0) {
				const userPermissions: string[] = (adminUserRole?.permissions ?? []) as string[];
				const hasAllPermissions = options.requiredPermissions.every((perm) => userPermissions.includes(perm));

				if (!hasAllPermissions) {
					res.status(403).json({ message: 'Forbidden - missing permissions' });
					return;
				}
			}

			next();
			return; // explicitly return void here
		} catch (err: any) {
			res.status(401).json({ message: 'Authentication failed', error: err.message });
			return;
		}
	};
};
