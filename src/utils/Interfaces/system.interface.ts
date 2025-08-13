import { Request, Response } from 'express';

export interface HRequest extends Request {
	metaInfo: {
		userId: string;
		tenantId: string;
		sessionId: string;
		userType: string;
		session: string;
	};
}
