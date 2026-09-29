import { InfluxDB, Point, QueryApi, WriteApi } from '@influxdata/influxdb-client';
import influxDB from '@/Config/Influx.Config';
import { config } from '@/Config/App.Config';

export interface WriteMetricDto {
  measurement: string;
  tags?: Record<string, string>;
  fields: Record<string, number | string | boolean>;
  timestamp?: string | number | Date;
}

export type MetricRow = Record<string, string | number | boolean | undefined>;

export const buildPoint = (dto: WriteMetricDto): Point => {
  const point = new Point(dto.measurement);

  Object.entries(dto.tags || {}).forEach(([key, value]) => {
    point.tag(key, value);
  });

  Object.entries(dto.fields).forEach(([key, value]) => {
    if (typeof value === 'number') {
      point.floatField(key, value);
    } else if (typeof value === 'boolean') {
      point.booleanField(key, value);
    } else {
      point.stringField(key, value);
    }
  });

  if (dto.timestamp) {
    point.timestamp(new Date(dto.timestamp));
  }

  return point;
};

export class MetricsService {
  private readonly writeApi: WriteApi;
  private readonly queryApi: QueryApi;

  constructor(client: InfluxDB = influxDB) {
    this.writeApi = client.getWriteApi(config.influx.org, config.influx.bucket, 'ns');
    this.queryApi = client.getQueryApi(config.influx.org);
  }

  async writeMetric(dto: WriteMetricDto): Promise<void> {
    try {
      this.writeApi.writePoint(buildPoint(dto));
      await this.writeApi.flush();
    } catch (error) {
      console.error('[ERROR] Error writing metric:', error);
      throw new Error('Error writing metric');
    }
  }

  async queryMetrics(measurement: string, range = '-1h'): Promise<MetricRow[]> {
    const fluxQuery = `from(bucket: "${config.influx.bucket}")
      |> range(start: ${range})
      |> filter(fn: (r) => r._measurement == "${measurement}")`;

    try {
      const rows: MetricRow[] = [];
      for await (const { values, tableMeta } of this.queryApi.iterateRows(fluxQuery)) {
        rows.push(tableMeta.toObject(values) as MetricRow);
      }
      return rows;
    } catch (error) {
      console.error('[ERROR] Error querying metrics:', error);
      throw new Error('Error querying metrics');
    }
  }

  async close(): Promise<void> {
    await this.writeApi.close();
  }
}
