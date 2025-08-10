import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseModel } from './base';
import { Hospital } from './hospital';
import { SubscriptionPlan } from './subscription-plan';
import { HospitalBranch } from './hospital-branch';
import { SubscriptionStatus } from '@Utility/enums';

@Entity({ name: 'subscriptions' })
export class Subscription extends BaseModel {
	@Column()
	tenantId!: string;

	@ManyToOne(() => SubscriptionPlan)
	@JoinColumn({ name: 'planId' })
	plan!: SubscriptionPlan;

	@Column()
	planId!: string;

	@ManyToOne(() => Hospital)
	@JoinColumn({ name: 'hospitalId' })
	hospital!: Hospital;

	@Column()
	hospitalId!: string;

	@ManyToOne(() => HospitalBranch, { nullable: true })
	@JoinColumn({ name: 'branchId' })
	branch?: HospitalBranch;

	@Column({ nullable: true })
	branchId?: string;

	@Column('timestamp')
	startDate!: Date;

	@Column('timestamp', { nullable: true })
	trialEndsAt?: Date;

	@Column('timestamp', { nullable: true })
	endDate?: Date;

	@Column({ default: SubscriptionStatus.ACTIVE })
	status!: SubscriptionStatus;

	@Column('jsonb', { nullable: true })
	usageStats?: Record<string, any>;

	@Column({ default: false })
	isTrial!: boolean;
}
