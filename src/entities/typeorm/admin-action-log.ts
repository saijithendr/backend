import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { AdminUser } from './admin-user';
import { BaseModel, TenantBaseModel } from './base';

// TODO: move this to mongodb
@Entity({ name: 'admin_action_logs' })
export class AdminActionLog extends BaseModel {
	@Column()
	adminUserId!: string;

	@ManyToOne(() => AdminUser)
	@JoinColumn({ name: 'adminUserId' })
	adminUser!: AdminUser;

	@Column()
	actionType!: string; // e.g. 'approve_creator', 'reject_listing', 'update_campaign'

	@Column({ nullable: true })
	targetEntity!: string; // e.g. 'creator_profile', 'listing', 'campaign'

	@Column({ nullable: true })
	targetEntityId!: string;

	@Column('json', { nullable: true })
	metadata?: any; // e.g. reasons, comments, old and new values

	@Column()
	performedAt!: Date;
}
