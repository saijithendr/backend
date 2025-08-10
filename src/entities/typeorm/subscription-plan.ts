import { Column, Entity } from 'typeorm';
import { BaseModel } from './base';
import { BillingCycle, SubscriptionPlanType } from '@Utility/enums';

@Entity({ name: 'subscription_plans' })
export class SubscriptionPlan extends BaseModel {
	@Column({ unique: true })
	name!: string;

	@Column('text')
	description!: string;

	@Column('decimal', { precision: 10, scale: 2, nullable: true })
	price?: number;

	@Column({ type: 'enum', enum: SubscriptionPlanType })
	planType!: SubscriptionPlanType;

	@Column({ type: 'enum', enum: BillingCycle, default: BillingCycle.NONE })
	billingCycle!: BillingCycle;

	@Column('jsonb', { nullable: true })
	features!: Record<string, any>;

	@Column({ nullable: true })
	createdForHospitalId?: string; // If custom plan, points to the hospital it’s created for
}
