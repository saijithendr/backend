import { Router } from 'express';
import tenantRoutes from './tenant.route';
import hospitalRoutes from './hospital.route';
import hospitalBranchRoutes from './hospital-branch.route';
import eventRoutes from './event.route';

const router = Router();

// routes
router.use('/tenants', tenantRoutes);
router.use('/hospitals', hospitalRoutes);
router.use('/hospital-branches', hospitalBranchRoutes);
router.use('/events', eventRoutes);

export default router;
