import { Test, TestingModule } from '@nestjs/testing';
import { FindReportStatsUseCase } from './find-report-stats.use-case';
import { VALIDATION_REPORT_REPOSITORY_TOKEN } from '@domain/validation-report/validation-report-repository.token';
import { ReportStats } from '@domain/validation-report/report-stats.type';

describe('FindReportStatsUseCase', () => {
  let useCase: FindReportStatsUseCase;
  const mockRepository = { findStats: jest.fn() };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FindReportStatsUseCase,
        { provide: VALIDATION_REPORT_REPOSITORY_TOKEN, useValue: mockRepository },
      ],
    }).compile();

    useCase = module.get(FindReportStatsUseCase);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });

  it('should return stats from repository', async () => {
    const stats: ReportStats = {
      totalReports: 100,
      uniqueUsers: 10,
      uniqueProjects: 5,
      uniqueStacks: 3,
      earliestReport: new Date('2024-01-01'),
      latestReport: new Date('2024-12-01'),
    };
    mockRepository.findStats.mockResolvedValue(stats);

    const result = await useCase.execute();

    expect(mockRepository.findStats).toHaveBeenCalledTimes(1);
    expect(result).toBe(stats);
  });
});
