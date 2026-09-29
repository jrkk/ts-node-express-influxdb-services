export const writeMetricSchema = {
  type: 'object',
  properties: {
    measurement: {
      type: 'string',
      minLength: 1,
      maxLength: 128,
      pattern: '^[a-zA-Z0-9_-]+$',
    },
    tags: {
      type: 'object',
      additionalProperties: {
        type: 'string',
      },
    },
    fields: {
      type: 'object',
      minProperties: 1,
      additionalProperties: {
        type: ['number', 'string', 'boolean'],
      },
    },
    timestamp: {
      type: 'string',
      format: 'date-time',
    },
  },
  required: ['measurement', 'fields'],
  additionalProperties: false,
} as const;

export const metricsQuerySchema = {
  type: 'object',
  properties: {
    measurement: {
      type: 'string',
      minLength: 1,
      maxLength: 128,
      pattern: '^[a-zA-Z0-9_-]+$',
    },
    range: {
      type: 'string',
      pattern: '^-[0-9]+(ns|u|µs|ms|s|m|h|d|w|mo|y)$',
      default: '-1h',
    },
  },
  required: ['measurement'],
  additionalProperties: false,
} as const;
