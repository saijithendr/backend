import { Entity, Column, CreateDateColumn, UpdateDateColumn, PrimaryGeneratedColumn, ManyToMany, JoinTable } from 'typeorm';
import { TenantBaseModel } from './base';
import { AdminRole } from './admin-role';
import { AdminUserStatus } from '@Utility/enums';

@Entity({ name: 'admin_users' })
export class AdminUser extends TenantBaseModel {
	@Column()
	name!: string;

	@Column({ unique: true })
	email!: string;

	// For simple enum role, uncomment this:
	// @Column({ type: 'enum', enum: AdminUserRole })
	// role!: AdminUserRole;

	@ManyToMany(() => AdminRole, (role) => role.users, { eager: true })
	@JoinTable({
		name: 'admin_user_roles',
		joinColumn: { name: 'adminUserId', referencedColumnName: 'id' },
		inverseJoinColumn: { name: 'roleId', referencedColumnName: 'id' },
	})
	roles!: AdminRole[];

	@Column({ type: 'enum', enum: AdminUserStatus, default: AdminUserStatus.ACTIVE })
	status!: AdminUserStatus;

	@Column({ nullable: true })
	lastLogin?: Date;

	@CreateDateColumn()
	createdAt!: Date;

	@UpdateDateColumn()
	updatedAt?: Date;
}
