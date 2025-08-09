import { Column, Entity } from 'typeorm';
import { BaseModel } from './base';

@Entity({ name: 'permissions' })
export class Permission extends BaseModel {
	@Column({ unique: true })
	code!: string; // e.g., 'VIEW_PATIENT_RECORDS'

	@Column()
	description!: string;
}
