import { Entity, Column, ManyToMany, JoinTable, ManyToOne, JoinColumn } from 'typeorm';
import { AdminUser } from './admin-user';
import { TenantBaseModel } from './base';
import { Hospital } from './hospital';
import { HospitalBranch } from './hospital-branch';

@Entity({ name: 'admin_roles' })
export class AdminRole extends TenantBaseModel {
	@Column({ unique: true })
	name!: string;

	@Column('simple-array', { nullable: true })
	permissions!: string[];

	@ManyToMany(() => AdminUser, (adminUser) => adminUser.roles)
	@JoinTable({
		name: 'admin_user_roles',
		joinColumn: { name: 'roleId', referencedColumnName: 'id' },
		inverseJoinColumn: { name: 'adminUserId', referencedColumnName: 'id' },
	})
	users!: AdminUser[];

	@Column()
	hospitalId?: string;

	@ManyToOne(() => Hospital)
	@JoinColumn({ name: 'hospitalId' })
	hospital!: Hospital;

	@Column()
	hospitalBranchId?: string;

	@ManyToOne(() => HospitalBranch)
	@JoinColumn({ name: 'hospitalBranchId' })
	hospitalBranch?: HospitalBranch;
}
