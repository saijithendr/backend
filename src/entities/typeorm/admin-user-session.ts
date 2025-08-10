import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { AdminUser } from './admin-user';
import { TenantBaseModel } from './base';

@Entity({ name: 'admin_user_sessions' })
export class AdminUserSession extends TenantBaseModel {
	@Column()
	adminUserId!: string;

	@ManyToOne(() => AdminUser)
	@JoinColumn({ name: 'adminUserId' })
	adminUser!: AdminUser;

	@Column()
	loginAt!: Date;

	@Column({ nullable: true })
	logoutAt?: Date;

	@Column({ nullable: true })
	ipAddress?: string;

	@Column({ nullable: true })
	userAgent?: string;
}
