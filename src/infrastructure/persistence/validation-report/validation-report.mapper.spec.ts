import { ValidationReportMapper } from './validation-report.mapper';
import { ValidationReportTypeOrmEntity } from './validation-report.typeorm-entity';
import { ValidationReport } from '@domain/validation-report/validation-report.entity';

describe('ValidationReportMapper', () => {
  let mapper: ValidationReportMapper;

  beforeEach(() => {
    mapper = new ValidationReportMapper();
  });

  it('should be defined', () => {
    expect(mapper).toBeDefined();
  });

  describe('toDomain', () => {
    it('should map all fields from entity to domain object', () => {
      const entity = new ValidationReportTypeOrmEntity();
      entity.id = 'uuid-123';
      entity.timestamp = new Date('2024-06-01');
      entity.userName = 'alice';
      entity.mcpName = 'mcp-docs';
      entity.project = 'my-project';
      entity.report = { stack: 'nestjs', analysis_type: 'code-review' };
      entity.createdAt = new Date('2024-06-01T10:00:00Z');

      const domain = mapper.toDomain(entity);

      expect(domain).toBeInstanceOf(ValidationReport);
      expect(domain.id).toBe(entity.id);
      expect(domain.timestamp).toBe(entity.timestamp);
      expect(domain.userName).toBe(entity.userName);
      expect(domain.mcpName).toBe(entity.mcpName);
      expect(domain.project).toBe(entity.project);
      expect(domain.report).toBe(entity.report);
      expect(domain.createdAt).toBe(entity.createdAt);
    });

    it('should map null createdAt correctly', () => {
      const entity = new ValidationReportTypeOrmEntity();
      entity.id = 'uuid-456';
      entity.timestamp = new Date();
      entity.userName = 'bob';
      entity.mcpName = 'mcp-commits';
      entity.project = 'proj';
      entity.report = {};
      entity.createdAt = null;

      const domain = mapper.toDomain(entity);

      expect(domain.createdAt).toBeNull();
    });
  });
});
