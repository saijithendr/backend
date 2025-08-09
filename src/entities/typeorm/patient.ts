import { Entity, Column } from 'typeorm';
import { TenantBaseModel } from './base';

@Entity({ name: 'patients' })
export class Patient extends TenantBaseModel {
	@Column()
	name!: string;

	@Column({ nullable: true })
	dob?: Date;

	@Column({ nullable: true })
	gender?: string;

	@Column({ nullable: true })
	contactNumber?: string;

	@Column({ nullable: true })
	email?: string;
}
