import { EncryptTransformer } from '@Helpers/encryption/transformer';
import { EmailVerificationStatus, MobileVerificationStatus } from '@Utility/enums';
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity({ name: 'tenants' })
export class Tenant {
	@PrimaryGeneratedColumn('uuid')
	id!: string;

	@Column({ unique: true })
	name: string = '';

	@Column({ nullable: true, transformer: new EncryptTransformer() })
	contactEmail: string = '';

	@Column({ nullable: true, transformer: new EncryptTransformer() })
	contactPhone: string = '';

	@Column({ default: EmailVerificationStatus.InProgress })
	emailVerificationStatus?: EmailVerificationStatus;

	@Column({ default: MobileVerificationStatus.InProgress })
	mobileVerificationStatus?: MobileVerificationStatus;

	@Column({ nullable: false, default: false })
	deleted: boolean = false;

	@CreateDateColumn()
	createdAt: Date = new Date();

	@UpdateDateColumn()
	updatedAt?: Date;
}
