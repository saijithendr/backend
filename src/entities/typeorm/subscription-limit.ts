import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseModel } from './base';
import { UsageMetric } from './usage-metric';
import { SubscriptionPlan } from './subscription-plan';

@Entity({ name: 'subscription_limits' })
export class SubscriptionLimit extends BaseModel {
	@ManyToOne(() => SubscriptionPlan)
	@JoinColumn({ name: 'planId' })
	plan!: SubscriptionPlan;

	@Column()
	planId!: string;

	@ManyToOne(() => UsageMetric)
	@JoinColumn({ name: 'usageMetricId' })
	usageMetric!: UsageMetric;

	@Column()
	usageMetricId!: string;

	@Column('int')
	maxAllowed!: number; // e.g., 500 appointments per month
}
