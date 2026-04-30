import { BadRequestException, NotFoundException } from '@nestjs/common';
import { ValidationReportController } from './validation-report.controller';
import { ValidationReport } from '@domain/validation-report/validation-report.entity';

describe('ValidationReportController', () => {
  let controller: ValidationReportController;

  const makeReport = (id = 'id-1'): ValidationReport => {
    const r = new ValidationReport();
    r.id = id;
    r.timestamp = new Date();
    r.userName = 'alice';
    r.mcpName = 'mcp-docs';
    r.project = 'proj';
    r.report = {};
    r.createdAt = null;
    return r;
  };

  const paginated = { data: [makeReport()], total: 1, page: 1, limit: 20 };

  const mockFindAll = { execute: jest.fn().mockResolvedValue(paginated) };
  const mockFindById = { execute: jest.fn() };
  const mockFindStats = { execute: jest.fn().mockResolvedValue({ totalReports: 1 }) };
  const mockFindTopUsers = { execute: jest.fn().mockResolvedValue([]) };
  const mockFindTopStacks = { execute: jest.fn().mockResolvedValue([]) };
  const mockFindUserMcpActivity = {
    execute: jest.fn().mockResolvedValue({ data: [], total: 0, page: 1, limit: 20 }),
  };
  const mockFindUserActivityChart = {
    execute: jest.fn().mockResolvedValue({ topUsers: [], topMcps: [], userMcpBreakdown: [] }),
  };
  const mockFindGroupedByUser = {
    execute: jest.fn().mockResolvedValue({ data: [], total: 0, page: 1, limit: 10 }),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    controller = new ValidationReportController(
      mockFindAll as never,
      mockFindById as never,
      mockFindStats as never,
      mockFindTopUsers as never,
      mockFindTopStacks as never,
      mockFindUserMcpActivity as never,
      mockFindUserActivityChart as never,
      mockFindGroupedByUser as never,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getAll', () => {
    it('should call findAll when no filters provided', async () => {
      await controller.getAll({});
      expect(mockFindAll.execute).toHaveBeenCalledWith({ page: 1, limit: 20 });
    });

    it('should pass text filters to findAll', async () => {
      await controller.getAll({ user: 'alice' });
      expect(mockFindAll.execute).toHaveBeenCalledWith({ page: 1, limit: 20, user: 'alice', project: undefined, mcpName: undefined, stack: undefined, startDate: undefined, endDate: undefined });
    });

    it('should pass combined filters and date range to findAll', async () => {
      await controller.getAll({
        user: 'alice',
        project: 'my-proj',
        mcpName: 'mcp-docs',
        stack: 'nestjs',
        startDate: '2026-01-01T00:00:00.000Z',
        endDate: '2026-01-31T23:59:59.999Z',
      });

      expect(mockFindAll.execute).toHaveBeenCalledWith({
        page: 1,
        limit: 20,
        user: 'alice',
        project: 'my-proj',
        mcpName: 'mcp-docs',
        stack: 'nestjs',
        startDate: new Date('2026-01-01T00:00:00.000Z'),
        endDate: new Date('2026-01-31T23:59:59.999Z'),
      });
    });

    it('should respect custom page and limit', async () => {
      await controller.getAll({ page: 2, limit: 5 });
      expect(mockFindAll.execute).toHaveBeenCalledWith({
        page: 2,
        limit: 5,
        user: undefined,
        project: undefined,
        mcpName: undefined,
        stack: undefined,
        startDate: undefined,
        endDate: undefined,
      });
    });

    it('should throw when a date is invalid', async () => {
      expect(() => controller.getAll({ startDate: 'not-a-date' })).toThrow(BadRequestException);
    });

    it('should throw when startDate is after endDate', async () => {
      expect(() =>
        controller.getAll({
          startDate: '2026-02-01T00:00:00.000Z',
          endDate: '2026-01-01T00:00:00.000Z',
        }),
      ).toThrow(BadRequestException);
    });
  });

  describe('getStats', () => {
    it('should return stats from use case', async () => {
      const result = await controller.getStats();
      expect(mockFindStats.execute).toHaveBeenCalledTimes(1);
      expect(result).toEqual({ totalReports: 1 });
    });
  });

  describe('getTopUsers', () => {
    it('should call findTopUsers with default limit 10', async () => {
      await controller.getTopUsers({});
      expect(mockFindTopUsers.execute).toHaveBeenCalledWith({ limit: 10, startDate: undefined, endDate: undefined });
    });

    it('should call findTopUsers with custom limit', async () => {
      await controller.getTopUsers({ limit: 5 });
      expect(mockFindTopUsers.execute).toHaveBeenCalledWith({ limit: 5, startDate: undefined, endDate: undefined });
    });

    it('should pass date filters to top users use case', async () => {
      await controller.getTopUsers({
        limit: 7,
        startDate: '2026-01-01T00:00:00.000Z',
        endDate: '2026-01-31T23:59:59.999Z',
      });

      expect(mockFindTopUsers.execute).toHaveBeenCalledWith({
        limit: 7,
        startDate: new Date('2026-01-01T00:00:00.000Z'),
        endDate: new Date('2026-01-31T23:59:59.999Z'),
      });
    });
  });

  describe('getTopStacks', () => {
    it('should call findTopStacks with default limit 10', async () => {
      await controller.getTopStacks({});
      expect(mockFindTopStacks.execute).toHaveBeenCalledWith({ limit: 10, startDate: undefined, endDate: undefined });
    });

    it('should pass date filters to top stacks use case', async () => {
      await controller.getTopStacks({
        limit: 3,
        startDate: '2026-01-01T00:00:00.000Z',
        endDate: '2026-01-31T23:59:59.999Z',
      });

      expect(mockFindTopStacks.execute).toHaveBeenCalledWith({
        limit: 3,
        startDate: new Date('2026-01-01T00:00:00.000Z'),
        endDate: new Date('2026-01-31T23:59:59.999Z'),
      });
    });
  });

  describe('getUserActivity', () => {
    it('should pass filters and range to activity use case', async () => {
      await controller.getUserActivity({
        page: 2,
        limit: 5,
        user: 'alice',
        project: 'mcp-docs',
        mcpName: 'commit',
        stack: 'python',
        startDate: '2026-01-01T00:00:00.000Z',
        endDate: '2026-01-31T23:59:59.999Z',
      });

      expect(mockFindUserMcpActivity.execute).toHaveBeenCalledWith({
        page: 2,
        limit: 5,
        user: 'alice',
        project: 'mcp-docs',
        mcpName: 'commit',
        stack: 'python',
        startDate: new Date('2026-01-01T00:00:00.000Z'),
        endDate: new Date('2026-01-31T23:59:59.999Z'),
      });
    });

    it('should throw when activity range is invalid', async () => {
      expect(() =>
        controller.getUserActivity({
          startDate: '2026-03-01T00:00:00.000Z',
          endDate: '2026-01-01T00:00:00.000Z',
        }),
      ).toThrow(BadRequestException);
    });
  });

  describe('getById', () => {
    it('should return report when found', async () => {
      const report = makeReport('id-x');
      mockFindById.execute.mockResolvedValue(report);

      const result = await controller.getById('id-x');

      expect(result).toBe(report);
    });

    it('should throw NotFoundException when not found', async () => {
      mockFindById.execute.mockResolvedValue(null);

      await expect(controller.getById('missing')).rejects.toThrow(NotFoundException);
    });
  });
});
