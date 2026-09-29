import { Request, Response, NextFunction } from 'express';
import { MetricsService, WriteMetricDto } from '@/Services/MetricsService';

const metricsService = new MetricsService();

/**
 * POST /api/metrics
 * Write a metric point to InfluxDB
 */
export const writeMetric = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // req.body is already validated by middleware
    await metricsService.writeMetric(req.body as WriteMetricDto);
    res.status(201).json({
      success: true,
      data: { message: 'Metric recorded' },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/metrics
 * Query metric points from InfluxDB
 */
export const queryMetrics = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // req.query is already validated by middleware
    const { measurement, range } = req.query as { measurement: string; range?: string };
    const data = await metricsService.queryMetrics(measurement, range);
    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const MetricsController = {
  writeMetric,
  queryMetrics,
};
