import { InfluxDB } from '@influxdata/influxdb-client';
import { config } from '@/Config/App.Config';

const influxDB = new InfluxDB({
  url: config.influx.url,
  token: config.influx.token,
});

export const connectInflux = async (): Promise<void> => {
  try {
    const response = await fetch(`${config.influx.url}/health`);
    if (!response.ok) {
      throw new Error(`InfluxDB health check responded with status ${response.status}`);
    }
    console.log('[INFO] InfluxDB connection has been established successfully.');
  } catch (error) {
    console.error('[ERROR] Unable to connect to InfluxDB:', error);
    throw error;
  }
};

export default influxDB;
