import { Entity, Column, ManyToOne, JoinColumn, PrimaryGeneratedColumn } from 'typeorm';
import { PatientVisit } from './patient-visit';
import { TenantBaseModel } from './base';

@Entity({ name: 'patient_lab_reports' })
export class PatientLabReport extends TenantBaseModel {
	@Column()
	patientVisitId!: string;

	@ManyToOne(() => PatientVisit)
	@JoinColumn({ name: 'patientVisitId' })
	visit!: PatientVisit;

	@Column()
	testName!: string;

	@Column({ nullable: true })
	testResult?: string;

	@Column({ nullable: true })
	reportFileUrl?: string; // link to uploaded report file

	@Column({ nullable: true })
	notes?: string;
}
