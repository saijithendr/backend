import { Entity, Column } from 'typeorm';
import { TenantBaseModel } from './base';

@Entity({ name: 'hospitals' })
export class Hospital extends TenantBaseModel {
	@Column()
	name!: string;

	@Column({ nullable: true })
	description!: string;

	@Column({ nullable: true })
	licenseNumber!: string;
}
