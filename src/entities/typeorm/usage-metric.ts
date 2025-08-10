import { Column, Entity } from 'typeorm';
import { BaseModel } from './base';

@Entity({ name: 'usage_metrics' })
export class UsageMetric extends BaseModel {
	@Column({ unique: true })
	code!: string;

	@Column()
	description!: string;

	@Column()
	displayName!: string;
}
