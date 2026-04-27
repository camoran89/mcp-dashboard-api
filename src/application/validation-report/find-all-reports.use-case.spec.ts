import { Test, TestingModule } from '@nestjs/testing';
import { FindAllReportsUseCase } from './find-all-reports.use-case';
import { VALIDATION_REPORT_REPOSITORY_TOKEN } from '@domain/validation-report/validation-report-repository.token';
import { PaginatedResult } from '@domain/shared/paginated-result.type';
import { ValidationReport } from '@domain/validation-report/validation-report.entity';

describe('FindAllReportsUseCase', () => {
  let useCase: FindAllReportsUseCase;
  const mockRepository = { findAll: jest.fn() };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FindAllReportsUseCase,
        { provide: VALIDATION_REPORT_REPOSITORY_TOKEN, useValue: mockRepository },
      ],
    }).compile();

    useCase = module.get(FindAllReportsUseCase);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });

  it('should delegate to repository.findAll and return its result', async () => {
    const expected: PaginatedResult<ValidationReport> = { data: [], total: 0, page: 1, limit: 20 };
    mockRepository.findAll.mockResolvedValue(expected);

    const result = await useCase.execute({ page: 1, limit: 20 });

    expect(mockRepository.findAll).toHaveBeenCalledWith({ page: 1, limit: 20 });
    expect(result).toBe(expected);
  });
});
