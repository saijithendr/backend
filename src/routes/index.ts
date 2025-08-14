import { Router } from 'express';
import tenantRoutes from './tenant.route';
import hospitalRoutes from './hospital.route';
import hospitalBranchRoutes from './hospital-branch.route';
import roleRoutes from './role.route';
import permissionsRoutes from './permission.route';
import userAccessRoutes from './user-access.route';
import patientTokenRoutes from './patient-token.route';
import eventRoutes from './event.route';

import adminAuthRoutes from './admin-auth.route';
import subscriptionPlanRoutes from './subscription-plan.routes';
import subscriptionLimitRoutes from './subscription-limit.routes';
import subscriptionUsageRoutes from './subscription-usage.routes';
import subscriptionRoutes from './subscription.route';

const router = Router();

// routes
router.use('/events', eventRoutes);
router.use('/tenants', tenantRoutes);
router.use('/hospitals', hospitalRoutes);
router.use('/hospital-branches', hospitalBranchRoutes);
router.use('/roles', roleRoutes);
router.use('/permissions', permissionsRoutes);
router.use('/user-access', userAccessRoutes);
router.use('/patient-token', patientTokenRoutes);

// platform admin routes
router.use('/platform-admin-auth', adminAuthRoutes);
router.use('/subscriptions', subscriptionRoutes);
router.use('/subscription-plans', subscriptionPlanRoutes);
router.use('/subscription-limits', subscriptionLimitRoutes);
router.use('/subscription-usage', subscriptionUsageRoutes);

export default router;
