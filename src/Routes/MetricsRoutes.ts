import { Router } from 'express';
import { writeMetric, queryMetrics } from '@/Controller/MetricsController';
import { validateWriteMetric, validateMetricsQuery } from '@/Middleware/Validator';

const router = Router();

/**
 * POST /api/metrics
 * Write a metric point to InfluxDB
 */
router.post('/', validateWriteMetric(), writeMetric);

/**
 * GET /api/metrics
 * Query metric points from InfluxDB
 */
router.get('/', validateMetricsQuery(), queryMetrics);

export default router;
