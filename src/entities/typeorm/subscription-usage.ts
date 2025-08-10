import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseModel } from './base';
import { Subscription } from './subscription';
import { UsageMetric } from './usage-metric';

@Entity({ name: 'subscription_usage' })
export class SubscriptionUsage extends BaseModel {
	@ManyToOne(() => Subscription)
	@JoinColumn({ name: 'subscriptionId' })
	subscription!: Subscription;

	@Column()
	subscriptionId!: string;

	@ManyToOne(() => UsageMetric)
	@JoinColumn({ name: 'usageMetricId' })
	usageMetric!: UsageMetric;

	@Column()
	usageMetricId!: string;

	@Column('int', { default: 0 })
	usedAmount!: number; // e.g., 150 appointments booked

	@Column('timestamp')
	usagePeriodStart!: Date;

	@Column('timestamp')
	usagePeriodEnd!: Date;
}
