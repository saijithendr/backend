import { Entity, Column } from 'typeorm';
import { TenantBaseModel } from './base';
import { EncryptTransformer } from '@Helpers/encryption/transformer';

@Entity({ name: 'hospitals' })
export class Hospital extends TenantBaseModel {
	@Column()
	name!: string;

	@Column({ nullable: true })
	description!: string;

	@Column({ nullable: true })
	licenseNumber!: string;

	@Column({ nullable: true, transformer: new EncryptTransformer() })
	contactEmail!: string;

	@Column({ nullable: true, transformer: new EncryptTransformer() })
	contactPhone!: string;
}
