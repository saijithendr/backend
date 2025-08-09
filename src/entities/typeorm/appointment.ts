import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { TenantBaseModel } from './base';
import { Hospital } from './hospital';
import { HospitalBranch } from './hospital-branch';

@Entity({ name: 'appointments' })
export class Appointment extends TenantBaseModel {
	@Column()
	patientId!: string;

	@Column()
	doctorId!: string;

	@ManyToOne(() => Hospital)
	@JoinColumn({ name: 'hospitalId' })
	hospital!: Hospital;

	@Column()
	hospitalId!: string;

	@ManyToOne(() => HospitalBranch)
	@JoinColumn({ name: 'branchId' })
	branch!: HospitalBranch;

	@Column()
	branchId!: string;

	@Column({ type: 'timestamp' })
	appointmentDate!: Date;

	@Column({ default: 'scheduled' })
	status!: 'scheduled' | 'completed' | 'cancelled' | 'no-show';

	@Column({ nullable: true })
	reason?: string;
}
