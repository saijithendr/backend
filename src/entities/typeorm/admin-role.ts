import { Entity, Column, ManyToMany, JoinTable, ManyToOne, JoinColumn } from 'typeorm';
import { AdminUser } from './admin-user';
import { BaseModel } from './base';
import { Hospital } from './hospital';
import { HospitalBranch } from './hospital-branch';

@Entity({ name: 'admin_roles' })
export class AdminRole extends BaseModel {
	@Column({})
	name!: string;

	@Column('text', { array: true, nullable: true })
	permissions!: string[];

	@Column()
	adminUserId!: string;

	@ManyToOne(() => AdminUser)
	@JoinColumn({ name: 'adminUserId' })
	adminUser!: AdminUser;

	@Column({ nullable: true })
	hospitalId?: string;

	@ManyToOne(() => Hospital)
	@JoinColumn({ name: 'hospitalId' })
	hospital!: Hospital;

	@Column({ nullable: true })
	hospitalBranchId?: string;

	@ManyToOne(() => HospitalBranch)
	@JoinColumn({ name: 'hospitalBranchId' })
	hospitalBranch?: HospitalBranch;
}
