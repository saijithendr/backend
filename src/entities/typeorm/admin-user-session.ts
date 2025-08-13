import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { AdminUser } from './admin-user';
import { BaseModel } from './base';
import { SessionStatus } from '@Utility/enums';

@Entity({ name: 'admin_user_sessions' })
export class AdminUserSession extends BaseModel {
	@Column()
	adminUserId!: string;

	@ManyToOne(() => AdminUser)
	@JoinColumn({ name: 'adminUserId' })
	adminUser!: AdminUser;

	@Column({ default: SessionStatus.Active })
	status!: SessionStatus;

	@Column()
	loginAt!: Date;

	@Column()
	expiresAt!: Date;

	@Column({ nullable: true })
	logoutAt?: Date;

	@Column({ nullable: true })
	ipAddress?: string;

	@Column({ nullable: true })
	userAgent?: string;
}
