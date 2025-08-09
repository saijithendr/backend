import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { Hospital } from './hospital';
import { TenantBaseModel } from './base';

@Entity({ name: 'hospital_branches' })
export class HospitalBranch extends TenantBaseModel {
	@Column()
	hospitalId!: string;

	@ManyToOne(() => Hospital)
	@JoinColumn({ name: 'hospitalId' })
	hospital!: Hospital;

	@Column()
	name!: string;

	@Column()
	addressLine1!: string;

	@Column({ nullable: true })
	addressLine2!: string;

	@Column()
	city!: string;

	@Column()
	state!: string;

	@Column()
	country!: string;

	@Column()
	postalCode!: string;

	@Column({ type: 'boolean', default: true })
	isActive: boolean;

	constructor() {
		super();
		this.isActive = true;
	}
}
