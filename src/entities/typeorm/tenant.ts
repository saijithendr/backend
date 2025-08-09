import { EncryptTransformer } from '@Helpers/encryption/transformer';
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity({ name: 'tenants' })
export class Tenant {
	@PrimaryGeneratedColumn('uuid')
	id!: string;

	@Column({ unique: true })
	name!: string;

	@Column({ nullable: true, transformer: new EncryptTransformer() })
	contactEmail!: string;

	@Column({ nullable: true, transformer: new EncryptTransformer() })
	contactPhone!: string;

	@Column({ nullable: false, default: false })
	deleted!: boolean;

	@CreateDateColumn()
	createdAt!: Date;

	@UpdateDateColumn()
	updatedAt?: Date;
}
