import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { PatientVisit } from './patient-visit';
import { TenantBaseModel } from './base';

@Entity({ name: 'patient_prescriptions' })
export class PatientPrescription extends TenantBaseModel {
	@Column()
	patientVisitId!: string;

	@ManyToOne(() => PatientVisit)
	@JoinColumn({ name: 'patientVisitId' })
	visit!: PatientVisit;

	@Column()
	medicineName!: string;

	@Column({ nullable: true })
	dosage?: string;

	@Column({ nullable: true })
	frequency?: string;

	@Column({ nullable: true })
	duration?: string;

	@Column({ nullable: true })
	instructions?: string;

	@Column({ nullable: true })
	reportFileUrl?: string; // link to uploaded prescription file
}
