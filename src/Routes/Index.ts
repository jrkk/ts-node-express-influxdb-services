import { Router } from 'express';
import healthRoutes from '@/Routes/HealthRoutes';
import userRoutes from '@/Routes/UserRoutes';
import metricsRoutes from '@/Routes/MetricsRoutes';

const router = Router();

// Mount route modules
router.use('/health', healthRoutes);
router.use('/users', userRoutes);
router.use('/metrics', metricsRoutes);

export default router;
