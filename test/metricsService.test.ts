import { expect } from 'chai';
import { buildPoint } from '../src/Services/MetricsService';

describe('MetricsService', () => {
  describe('buildPoint', () => {
    it('should build a point with the given measurement and tags', () => {
      const point = buildPoint({
        measurement: 'cpu_usage',
        tags: { host: 'server-1' },
        fields: { value: 42.5 },
      });

      const line = point.toLineProtocol();

      expect(line).to.be.a('string');
      expect(line).to.include('cpu_usage');
      expect(line).to.include('host=server-1');
      expect(line).to.include('value=42.5');
    });

    it('should support string and boolean fields', () => {
      const point = buildPoint({
        measurement: 'status_check',
        fields: { message: 'ok', healthy: true },
      });

      const line = point.toLineProtocol();

      expect(line).to.include('status_check');
      expect(line).to.include('message="ok"');
      expect(line).to.include('healthy=T');
    });

    it('should apply an explicit timestamp when provided', () => {
      const timestamp = new Date('2026-01-01T00:00:00.000Z');
      const point = buildPoint({
        measurement: 'status_check',
        fields: { healthy: true },
        timestamp,
      });

      const line = point.toLineProtocol();

      expect(line).to.include(String(timestamp.getTime() * 1_000_000));
    });
  });
});
