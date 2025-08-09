import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { TenantBaseModel } from './base';
import { User } from './user';
import { Role } from './role';
import { Hospital } from './hospital';
import { HospitalBranch } from './hospital-branch';

@Entity({ name: 'user_access' })
@Index(['userId', 'roleId', 'tenantId', 'hospitalId', 'branchId'], { unique: true })
export class UserAccess extends TenantBaseModel {
	@Column()
	userId!: string;

	@Column()
	roleId!: string;

	@Column({ nullable: true })
	hospitalId?: string;

	@Column({ nullable: true })
	branchId?: number;

	@ManyToOne(() => User, { onDelete: 'CASCADE' })
	@JoinColumn({ name: 'userId' })
	user!: User;

	@ManyToOne(() => Role, { onDelete: 'CASCADE' })
	@JoinColumn({ name: 'roleId' })
	role!: Role;

	@ManyToOne(() => Hospital, { onDelete: 'CASCADE' })
	@JoinColumn({ name: 'hospitalId' })
	hospital?: Hospital;

	@ManyToOne(() => HospitalBranch, { onDelete: 'CASCADE' })
	@JoinColumn({ name: 'branchId' })
	branch?: HospitalBranch;
}
