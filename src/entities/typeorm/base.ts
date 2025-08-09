import { PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Tenant } from './tenant';

export class BaseModel {
	@PrimaryGeneratedColumn('uuid')
	id!: string;

	@CreateDateColumn()
	createdAt!: Date;

	@UpdateDateColumn()
	updatedAt?: Date;

	@Column({ nullable: false, default: false })
	deleted!: boolean;
}

export class TenantBaseModel extends BaseModel {
	@Column()
	tenantId!: string;

	@ManyToOne(() => Tenant)
	@JoinColumn({ name: 'tenantId' })
	tenant!: Tenant;
}
