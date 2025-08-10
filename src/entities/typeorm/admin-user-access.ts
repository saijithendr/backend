import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { AdminUser } from './admin-user';
import { TenantBaseModel } from './base';

@Entity({ name: 'admin_user_access' })
export class AdminUserAccess extends TenantBaseModel {
	@Column()
	adminUserId!: string;

	@ManyToOne(() => AdminUser)
	@JoinColumn({ name: 'adminUserId' })
	adminUser!: AdminUser;

	@Column()
	password!: string; // hash

	@Column()
	passwordLastUpdatedAt!: Date;
}
