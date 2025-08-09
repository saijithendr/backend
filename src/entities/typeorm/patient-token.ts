import { Entity, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { TenantBaseModel } from './base';
import { HospitalBranch } from './hospital-branch';
import { User } from './user';
import { TokenStatus } from '@Utility/enums';

@Entity({ name: 'patient_tokens' })
export class PatientToken extends TenantBaseModel {
	@Column()
	patientName!: string;

	@Column({ nullable: true })
	patientContact?: string;

	@Column()
	hospitalBranchId!: string;

	@ManyToOne(() => HospitalBranch)
	@JoinColumn({ name: 'hospitalBranchId' })
	hospitalBranch!: HospitalBranch;

	@Column({ nullable: true })
	doctorId?: string; // If assigned to specific doctor

	@ManyToOne(() => User)
	@JoinColumn({ name: 'doctorId' })
	doctor?: User;

	@Column({ type: 'enum', enum: TokenStatus, default: TokenStatus.WAITING })
	status!: TokenStatus;

	@Column({ nullable: true })
	appointmentTime?: Date; // for booked tokens

	@Column({ nullable: true })
	tokenNumber?: number; // unique queue token number for the day
}
