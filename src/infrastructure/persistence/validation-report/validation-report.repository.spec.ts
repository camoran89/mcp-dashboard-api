import { ValidationReportRepository } from './validation-report.repository';
import { ValidationReportMapper } from './validation-report.mapper';
import { ValidationReportTypeOrmEntity } from './validation-report.typeorm-entity';
import { ValidationReport } from '@domain/validation-report/validation-report.entity';

describe('ValidationReportRepository', () => {
  let repository: ValidationReportRepository;
  let mockMapper: jest.Mocked<ValidationReportMapper>;
  let mockOrm: {
    findAndCount: jest.Mock;
    findOne: jest.Mock;
    query: jest.Mock;
    createQueryBuilder: jest.Mock;
  };

  const buildEntity = (overrides: Partial<ValidationReportTypeOrmEntity> = {}): ValidationReportTypeOrmEntity => {
    const e = new ValidationReportTypeOrmEntity();
    e.id = 'id-1';
    e.timestamp = new Date();
    e.userName = 'alice';
    e.mcpName = 'mcp-docs';
    e.project = 'proj';
    e.report = {};
    e.createdAt = new Date();
    return Object.assign(e, overrides);
  };

  const buildDomain = (): ValidationReport => {
    const d = new ValidationReport();
    d.id = 'id-1';
    return d;
  };

  beforeEach(() => {
    const qb = {
      select: jest.fn().mockReturnThis(),
      where: jest.fn().mockReturnThis(),
      andWhere: jest.fn().mockReturnThis(),
      orderBy: jest.fn().mockReturnThis(),
      skip: jest.fn().mockReturnThis(),
      take: jest.fn().mockReturnThis(),
      getManyAndCount: jest.fn().mockResolvedValue([[], 0]),
    };

    mockMapper = { toDomain: jest.fn().mockReturnValue(buildDomain()) } as unknown as jest.Mocked<ValidationReportMapper>;

    mockOrm = {
      findAndCount: jest.fn().mockResolvedValue([[], 0]),
      findOne: jest.fn().mockResolvedValue(null),
      query: jest.fn().mockResolvedValue([{}]),
      createQueryBuilder: jest.fn().mockReturnValue(qb),
    };

    repository = new ValidationReportRepository(mockOrm as never, mockMapper);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  describe('findAll', () => {
    it('should return paginated results', async () => {
      const entity = buildEntity();
      mockOrm.createQueryBuilder().getManyAndCount.mockResolvedValue([[entity], 1]);

      const result = await repository.findAll({ page: 1, limit: 10 });

      expect(result.total).toBe(1);
      expect(result.page).toBe(1);
      expect(result.limit).toBe(10);
      expect(mockMapper.toDomain).toHaveBeenCalledWith(entity);
    });

    it('should calculate skip as (page-1)*limit', async () => {
      await repository.findAll({ page: 3, limit: 5 });
      expect(mockOrm.createQueryBuilder().skip).toHaveBeenCalledWith(10);
      expect(mockOrm.createQueryBuilder().take).toHaveBeenCalledWith(5);
    });

    it('should apply combined text and date filters', async () => {
      const startDate = new Date('2026-01-01T00:00:00.000Z');
      const endDate = new Date('2026-01-31T23:59:59.999Z');

      await repository.findAll({
        page: 1,
        limit: 10,
        user: 'alice',
        project: 'proj',
        mcpName: 'mcp-docs',
        stack: 'nestjs',
        startDate,
        endDate,
      });

      expect(mockOrm.createQueryBuilder().andWhere).toHaveBeenCalledWith('vr.userName ILIKE :userName', { userName: '%alice%' });
      expect(mockOrm.createQueryBuilder().andWhere).toHaveBeenCalledWith('vr.project ILIKE :project', { project: '%proj%' });
      expect(mockOrm.createQueryBuilder().andWhere).toHaveBeenCalledWith('vr.mcpName ILIKE :mcpName', { mcpName: '%mcp-docs%' });
      expect(mockOrm.createQueryBuilder().andWhere).toHaveBeenCalledWith("vr.report->>'stack' ILIKE :stack", { stack: '%nestjs%' });
      expect(mockOrm.createQueryBuilder().andWhere).toHaveBeenCalledWith('vr.timestamp >= :startDate', { startDate });
      expect(mockOrm.createQueryBuilder().andWhere).toHaveBeenCalledWith('vr.timestamp <= :endDate', { endDate });
    });
  });

  describe('findById', () => {
    it('should return domain entity when found', async () => {
      const entity = buildEntity();
      mockOrm.findOne.mockResolvedValue(entity);

      const result = await repository.findById('id-1');

      expect(result).not.toBeNull();
      expect(mockMapper.toDomain).toHaveBeenCalledWith(entity);
    });

    it('should return null when not found', async () => {
      mockOrm.findOne.mockResolvedValue(null);

      const result = await repository.findById('missing');

      expect(result).toBeNull();
    });
  });

  describe('findByUser', () => {
    it('should filter by userName using partial match', async () => {
      await repository.findByUser('alice', { page: 1, limit: 5 });
      expect(mockOrm.createQueryBuilder().andWhere).toHaveBeenCalledWith('vr.userName ILIKE :userName', { userName: '%alice%' });
    });
  });

  describe('findByProject', () => {
    it('should filter by project', async () => {
      await repository.findByProject('proj', { page: 1, limit: 5 });
      expect(mockOrm.createQueryBuilder().andWhere).toHaveBeenCalledWith('vr.project ILIKE :project', { project: '%proj%' });
    });
  });

  describe('findByMcpName', () => {
    it('should filter by mcpName', async () => {
      await repository.findByMcpName('mcp-docs', { page: 1, limit: 5 });
      expect(mockOrm.createQueryBuilder().andWhere).toHaveBeenCalledWith('vr.mcpName ILIKE :mcpName', { mcpName: '%mcp-docs%' });
    });
  });

  describe('findByStack', () => {
    it('should use query builder with stack filter', async () => {
      await repository.findByStack('nestjs', { page: 1, limit: 5 });
      expect(mockOrm.createQueryBuilder().andWhere).toHaveBeenCalledWith("vr.report->>'stack' ILIKE :stack", { stack: '%nestjs%' });
    });
  });

  describe('findStats', () => {
    it('should execute raw stats query and return result', async () => {
      const stats = { totalReports: 10, uniqueUsers: 2, uniqueProjects: 1, uniqueStacks: 1, earliestReport: null, latestReport: null };
      mockOrm.query.mockResolvedValue([stats]);

      const result = await repository.findStats();

      expect(result).toBe(stats);
    });
  });

  describe('findTopUsers', () => {
    it('should execute raw query with limit', async () => {
      const rows = [{ userName: 'alice', reportCount: 5, lastReport: new Date() }];
      mockOrm.query.mockResolvedValue(rows);

      const result = await repository.findTopUsers(5);

      expect(mockOrm.query).toHaveBeenCalledWith(expect.any(String), [5]);
      expect(result).toBe(rows);
    });

    it('should append date filters before the limit placeholder', async () => {
      const rows = [{ userName: 'alice', reportCount: 5, lastReport: new Date() }];
      const startDate = new Date('2026-01-01T00:00:00.000Z');
      const endDate = new Date('2026-01-31T23:59:59.999Z');
      mockOrm.query.mockResolvedValue(rows);

      await repository.findTopUsers(5, { startDate, endDate });

      expect(mockOrm.query).toHaveBeenCalledWith(expect.stringContaining('WHERE timestamp >= $1 AND timestamp <= $2'), [startDate, endDate, 5]);
    });
  });

  describe('findTopStacks', () => {
    it('should execute raw query with limit', async () => {
      const rows = [{ stack: 'nestjs', usageCount: 10, lastUsed: new Date() }];
      mockOrm.query.mockResolvedValue(rows);

      const result = await repository.findTopStacks(10);

      expect(mockOrm.query).toHaveBeenCalledWith(expect.any(String), [10]);
      expect(result).toBe(rows);
    });

    it('should append date filters to the top stacks query', async () => {
      const rows = [{ stack: 'nestjs', usageCount: 10, lastUsed: new Date() }];
      const startDate = new Date('2026-01-01T00:00:00.000Z');
      const endDate = new Date('2026-01-31T23:59:59.999Z');
      mockOrm.query.mockResolvedValue(rows);

      await repository.findTopStacks(10, { startDate, endDate });

      expect(mockOrm.query).toHaveBeenCalledWith(expect.stringContaining('mcp_name IS NOT NULL AND timestamp >= $1 AND timestamp <= $2'), [startDate, endDate, 10]);
    });
  });

  describe('findUserActivity', () => {
    it('should execute aggregated query with pagination and filters', async () => {
      const rows = [
        {
          userName: 'alice',
          mcpName: 'commit',
          usageCount: 8,
          projectCount: 2,
          projects: ['mcp-commits', 'mcp-docs'],
          firstUsed: new Date('2026-01-01T00:00:00.000Z'),
          lastUsed: new Date('2026-01-15T00:00:00.000Z'),
          totalCount: 1,
        },
      ];
      const startDate = new Date('2026-01-01T00:00:00.000Z');
      const endDate = new Date('2026-01-31T23:59:59.999Z');
      mockOrm.query.mockResolvedValue(rows);

      const result = await repository.findUserActivity({
        page: 2,
        limit: 10,
        user: 'ali',
        project: 'mcp',
        mcpName: 'commit',
        stack: 'python',
        startDate,
        endDate,
      });

      expect(mockOrm.query).toHaveBeenCalledWith(expect.stringContaining('GROUP BY user_name, mcp_name'), [
        '%ali%',
        '%mcp%',
        '%commit%',
        '%python%',
        startDate,
        endDate,
        10,
        10,
      ]);
      expect(result).toEqual({
        data: [
          {
            userName: 'alice',
            mcpName: 'commit',
            usageCount: 8,
            projectCount: 2,
            projects: ['mcp-commits', 'mcp-docs'],
            firstUsed: new Date('2026-01-01T00:00:00.000Z'),
            lastUsed: new Date('2026-01-15T00:00:00.000Z'),
          },
        ],
        total: 1,
        page: 2,
        limit: 10,
      });
    });

    it('should return empty paginated result when no rows are found', async () => {
      mockOrm.query.mockResolvedValue([]);

      const result = await repository.findUserActivity({ page: 1, limit: 20 });

      expect(result).toEqual({ data: [], total: 0, page: 1, limit: 20 });
    });
  });
});
