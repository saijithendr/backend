import { Router } from 'express';
import tenantRoutes from './tenant.route';

const router = Router();

// routes
router.use('/tenants', tenantRoutes);

export default router;
