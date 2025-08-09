import { Column, Entity } from 'typeorm';
import { TenantBaseModel } from './base';

@Entity({ name: 'users' })
export class User extends TenantBaseModel {
	@Column()
	firstName!: string;

	@Column()
	lastName!: string;

	@Column({ unique: true })
	email!: string;

	@Column()
	passwordHash!: string;

	@Column({ nullable: true })
	phoneNumber!: string;

	@Column({ nullable: true })
	specialization!: string;
}
