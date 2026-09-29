import { describe, it } from 'mocha';
import { expect } from 'chai';
import { schemaValidator } from '../src/Schemas/validator';

describe('Schema Validation', () => {
  describe('User Schema Validation', () => {
    describe('createUser validation', () => {
      it('should validate a valid user creation request', () => {
        const validUser = {
          email: 'test@example.com',
          firstName: 'John',
          lastName: 'Doe',
        };

        const result = schemaValidator.validateCreateUser(validUser);
        expect(result.isValid).to.be.true;
        expect(result.errors).to.be.undefined;
      });

      it('should reject invalid email format', () => {
        const invalidUser = {
          email: 'invalid-email',
          firstName: 'John',
          lastName: 'Doe',
        };

        const result = schemaValidator.validateCreateUser(invalidUser);
        expect(result.isValid).to.be.false;
        expect(result.errors).to.be.an('array');
        expect(result.errors?.[0]).to.contain('email');
      });

      it('should reject missing required fields', () => {
        const incompleteUser = {
          email: 'test@example.com',
          firstName: 'John',
        };

        const result = schemaValidator.validateCreateUser(incompleteUser);
        expect(result.isValid).to.be.false;
        expect(result.errors).to.be.an('array');
      });

      it('should reject additional properties', () => {
        const userWithExtra = {
          email: 'test@example.com',
          firstName: 'John',
          lastName: 'Doe',
          extraField: 'should be removed',
        };

        const result = schemaValidator.validateCreateUser(userWithExtra);
        // AJV removes additional properties by default
        expect(result.isValid).to.be.true;
        expect(userWithExtra).to.not.have.property('extraField');
      });

      it('should reject invalid name patterns', () => {
        const invalidUser = {
          email: 'test@example.com',
          firstName: '123Invalid',
          lastName: 'Doe',
        };

        const result = schemaValidator.validateCreateUser(invalidUser);
        expect(result.isValid).to.be.false;
        expect(result.errors).to.be.an('array');
        expect(result.errors?.[0]).to.contain('firstName');
      });
    });

    describe('getUserByIdParams validation', () => {
      it('should validate valid user ID parameter', () => {
        const validParams = {
          id: '123',
        };

        const result = schemaValidator.validateGetUserByIdParams(validParams);
        expect(result.isValid).to.be.true;
      });

      it('should reject invalid user ID parameter', () => {
        const invalidParams = {
          id: '0',
        };

        const result = schemaValidator.validateGetUserByIdParams(invalidParams);
        expect(result.isValid).to.be.false;
        expect(result.errors).to.be.an('array');
      });

      it('should reject non-numeric user ID', () => {
        const invalidParams = {
          id: 'abc',
        };

        const result = schemaValidator.validateGetUserByIdParams(invalidParams);
        expect(result.isValid).to.be.false;
      });
    });

    describe('updateUser validation', () => {
      it('should validate partial user update', () => {
        const validUpdate = {
          firstName: 'UpdatedName',
        };

        const result = schemaValidator.validateUpdateUser(validUpdate);
        expect(result.isValid).to.be.true;
      });

      it('should validate complete user update', () => {
        const validUpdate = {
          email: 'updated@example.com',
          firstName: 'Updated',
          lastName: 'Name',
        };

        const result = schemaValidator.validateUpdateUser(validUpdate);
        expect(result.isValid).to.be.true;
      });

      it('should reject empty update object', () => {
        const emptyUpdate = {};

        const result = schemaValidator.validateUpdateUser(emptyUpdate);
        expect(result.isValid).to.be.false;
      });
    });

    describe('pagination query validation', () => {
      it('should validate pagination query with defaults', () => {
        const validQuery = {};

        const result = schemaValidator.validatePaginationQuery(validQuery);
        expect(result.isValid).to.be.true;
      });

      it('should validate complete pagination query', () => {
        const validQuery = {
          page: '2',
          limit: '20',
          sortBy: 'email',
          sortOrder: 'desc',
        };

        const result = schemaValidator.validatePaginationQuery(validQuery);
        expect(result.isValid).to.be.true;
      });

      it('should reject invalid sort field', () => {
        const invalidQuery = {
          sortBy: 'invalidField',
        };

        const result = schemaValidator.validatePaginationQuery(invalidQuery);
        expect(result.isValid).to.be.false;
      });
    });
  });

  describe('Metrics Schema Validation', () => {
    describe('writeMetric validation', () => {
      it('should validate a valid metric write request', () => {
        const validMetric = {
          measurement: 'cpu_usage',
          tags: { host: 'server-1' },
          fields: { value: 42.5 },
        };

        const result = schemaValidator.validateWriteMetric(validMetric);
        expect(result.isValid).to.be.true;
      });

      it('should reject a request missing fields', () => {
        const invalidMetric = {
          measurement: 'cpu_usage',
        };

        const result = schemaValidator.validateWriteMetric(invalidMetric);
        expect(result.isValid).to.be.false;
        expect(result.errors).to.be.an('array');
      });

      it('should reject an invalid measurement name', () => {
        const invalidMetric = {
          measurement: 'invalid measurement!',
          fields: { value: 1 },
        };

        const result = schemaValidator.validateWriteMetric(invalidMetric);
        expect(result.isValid).to.be.false;
      });
    });

    describe('metricsQuery validation', () => {
      it('should validate a query with a measurement and range', () => {
        const validQuery = {
          measurement: 'cpu_usage',
          range: '-6h',
        };

        const result = schemaValidator.validateMetricsQuery(validQuery);
        expect(result.isValid).to.be.true;
      });

      it('should reject a query missing a measurement', () => {
        const invalidQuery = {};

        const result = schemaValidator.validateMetricsQuery(invalidQuery);
        expect(result.isValid).to.be.false;
      });

      it('should reject an invalid range format', () => {
        const invalidQuery = {
          measurement: 'cpu_usage',
          range: 'not-a-range',
        };

        const result = schemaValidator.validateMetricsQuery(invalidQuery);
        expect(result.isValid).to.be.false;
      });
    });
  });

  describe('Error Handling', () => {
    it('should throw error for unknown schema', () => {
      expect(() => {
        schemaValidator.validate('unknownSchema', {});
      }).to.throw("Schema validator 'unknownSchema' not found");
    });
  });
});
