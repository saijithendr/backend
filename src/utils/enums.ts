export enum Env {
	Dev = 'DEV',
	Test = 'TEST',
	Stagging = 'STAGGING',
	Prod = 'PROD',
}

export enum TokenStatus {
	WAITING = 'waiting',
	CALLED = 'called',
	COMPLETED = 'completed',
	CANCELLED = 'cancelled',
}

export enum BillingCycle {
	MONTHLY = 'monthly',
	QUARTERLY = 'quarterly',
	YEARLY = 'yearly',
	NONE = 'none',
}

export enum SubscriptionPlanType {
	PAY_PER_USE = 'pay_per_use',
	RECURRING = 'recurring',
	CUSTOM = 'custom',
}

export enum SubscriptionStatus {
	ACTIVE = 'active',
	PENDING = 'pending',
	CANCELED = 'canceled',
	EXPIRED = 'expired',
}

export enum AdminUserRole {
	SUPER_ADMIN = 'super_admin',
	SUPPORT_ADMIN = 'support_admin',
	SUPPORT = 'support',
}

export enum AdminUserStatus {
	ACTIVE = 'active',
	SUSPENDED = 'suspended',
}

export enum SessionStatus {
	Active = 'active',
	Expired = 'expired',
	LoggedOut = 'log_out',
	ForceLogOut = 'force_logout',
}

export enum EmailVerificationStatus {
	InProgress = 'in_progress',
	Completed = 'completed',
	Failed = 'failed',
}

export enum MobileVerificationStatus {
	InProgress = 'in_progress',
	Completed = 'completed',
	Failed = 'failed',
}
