import { Column, Entity, Index } from 'typeorm';
import { TenantBaseModel } from './base';

@Entity({ name: 'roles' })
@Index(['tenantId', 'name'], { unique: true })
export class Role extends TenantBaseModel {
	@Column()
	name!: string; // e.g., 'doctor', 'admin'

	@Column()
	description!: string;

	@Column('text', { array: true, nullable: true })
	permissions!: string[];
}
