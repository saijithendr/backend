import { Entity, Column, ManyToOne, JoinColumn, PrimaryGeneratedColumn } from 'typeorm';
import { PatientVisit } from './patient-visit';
import { TenantBaseModel } from './base';

@Entity({ name: 'patient_diagnoses' })
export class PatientDiagnosis extends TenantBaseModel {
	@Column()
	patientVisitId!: string;

	@ManyToOne(() => PatientVisit)
	@JoinColumn({ name: 'patientVisitId' })
	visit!: PatientVisit;

	@Column()
	diagnosisCode!: string; // ICD-10 code, or local codes

	@Column({ nullable: true })
	description?: string; // textual description

	@Column({ nullable: true })
	notes?: string;
}
