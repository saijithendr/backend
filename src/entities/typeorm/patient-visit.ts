import { Entity, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn, PrimaryGeneratedColumn } from 'typeorm';
import { Patient } from './patient';
import { HospitalBranch } from './hospital-branch';
import { User } from './user'; // Doctor or attending staff
import { TenantBaseModel } from './base';

@Entity({ name: 'patient_visits' })
export class PatientVisit extends TenantBaseModel {
	@Column()
	patientId!: string;

	@ManyToOne(() => Patient)
	@JoinColumn({ name: 'patientId' })
	patient!: Patient;

	@Column()
	hospitalBranchId!: string;

	@ManyToOne(() => HospitalBranch)
	@JoinColumn({ name: 'hospitalBranchId' })
	hospitalBranch!: HospitalBranch;

	@Column({ nullable: true })
	doctorId?: string;

	@ManyToOne(() => User)
	@JoinColumn({ name: 'doctorId' })
	doctor?: User;

	@Column({ type: 'timestamp' })
	visitDate!: Date;

	@Column({ nullable: true })
	reason?: string; // chief complaint or reason for visit
}
