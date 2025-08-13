import { Entity, Column, CreateDateColumn, UpdateDateColumn, ManyToMany, JoinTable } from 'typeorm';
import { BaseModel } from './base';
import { AdminRole } from './admin-role';
import { AdminUserStatus } from '@Utility/enums';
import { EncryptTransformer } from '@Helpers/encryption/transformer';

@Entity({ name: 'admin_users' })
export class AdminUser extends BaseModel {
	@Column({ transformer: new EncryptTransformer() })
	name!: string;

	@Column({ unique: true, transformer: new EncryptTransformer() })
	email!: string;

	// For simple enum role, uncomment this:
	// @Column({ type: 'enum', enum: AdminUserRole })
	// role!: AdminUserRole;

	@Column({ type: 'enum', enum: AdminUserStatus, default: AdminUserStatus.ACTIVE })
	status!: AdminUserStatus;

	@Column({ nullable: true })
	lastLogin?: Date;

	@CreateDateColumn()
	createdAt!: Date;

	@UpdateDateColumn()
	updatedAt?: Date;
}
