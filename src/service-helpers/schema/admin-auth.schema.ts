import { AdminUserRole } from '@Utility/enums';

export const AdminUserRegSchema = {
	name: { type: 'string' },
	email: { type: 'email' },
	password: { type: 'string' },
	confirmPassword: { type: 'string' },
	role: { type: 'enum', values: [AdminUserRole.SUPER_ADMIN, AdminUserRole.SUPPORT, AdminUserRole.SUPPORT_ADMIN] },
};

export const AdminUserLoginSchema = {
	email: { type: 'email' },
	password: { type: 'string' },
};
