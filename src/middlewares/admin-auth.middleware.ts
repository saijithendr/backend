import { Request, Response, NextFunction } from 'express';
import { RepositoryBase } from '@TypeOrmRepository/base.repository';
import { AdminUserSession } from '@TypeOrmModels/admin-user-session';
import { SystemHelper } from '@Utility/system-helper';
import { verifyJwtToken } from '@Utility/jwt-helper';

// export async function adminAuthMiddleware(req: Request, res: Response, next: NextFunction): Promise<Response | void> {
// 	try {
// 		const authHeader = req.headers.authorization;
// 		if (!authHeader || !authHeader.startsWith('Bearer ')) {
// 			return SystemHelper.throwError(req, res, 401, 'Authorization token missing', 'UNAUTHORIZED');
// 		}

// 		const token = authHeader.split(' ')[1];
// 		const decoded = verifyJwtToken(token);

// 		if (!decoded || typeof decoded !== 'object' || !('sessionId' in decoded)) {
// 			return SystemHelper.throwError(req, res, 401, 'Invalid token', 'UNAUTHORIZED');
// 		}

// 		const sessionId = (decoded as any).sessionId;
// 		const session = await RepositoryBase.getResourceById(AdminUserSession, { id: sessionId, valid: true });
// 		if (!session) {
// 			return SystemHelper.throwError(req, res, 401, 'Session expired or invalidated', 'UNAUTHORIZED');
// 		}

// 		// Attach user/session info to request
// 		(req as any).userId = (decoded as any).userId;
// 		(req as any).tenantId = (decoded as any).tenantId;
// 		(req as any).sessionId = sessionId;

// 		next(); // call next to proceed
// 		return; // explicitly return void here
// 	} catch (err: any) {
// 		return SystemHelper.throwError(req, res, 401, 'Authentication failed', 'UNAUTHORIZED', { errorMeta: err.message });
// 	}
// }

export async function adminAuthMiddleware(req: Request, res: Response, next: NextFunction): Promise<void> {
	try {
		const authHeader = req.headers.authorization;
		if (!authHeader || !authHeader.startsWith('Bearer ')) {
			res.status(401).json({ message: 'Authorization token missing' });
			return; // important: just return void here
		}

		const token = authHeader.split(' ')[1];
		const decoded = verifyJwtToken(token);
		if (!decoded || typeof decoded !== 'object' || !('sessionId' in decoded)) {
			res.status(401).json({ message: 'Invalid token' });
			return;
		}

		const sessionId = (decoded as any).sessionId;
		const session = await RepositoryBase.getResourceById(AdminUserSession, { id: sessionId });

		if (!session) {
			res.status(401).json({ message: 'Session expired or invalidated' });
			return;
		}

		(req as any).userId = (decoded as any).userId;
		(req as any).tenantId = (decoded as any).tenantId;
		(req as any).sessionId = sessionId;

		next();
	} catch (err: any) {
		res.status(401).json({ message: 'Authentication failed', error: err.message });
	}
}
