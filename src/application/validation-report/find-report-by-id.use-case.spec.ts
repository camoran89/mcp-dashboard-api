import { Test, TestingModule } from '@nestjs/testing';
import { FindReportByIdUseCase } from './find-report-by-id.use-case';
import { VALIDATION_REPORT_REPOSITORY_TOKEN } from '@domain/validation-report/validation-report-repository.token';
import { ValidationReport } from '@domain/validation-report/validation-report.entity';

describe('FindReportByIdUseCase', () => {
  let useCase: FindReportByIdUseCase;
  const mockRepository = { findById: jest.fn() };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FindReportByIdUseCase,
        { provide: VALIDATION_REPORT_REPOSITORY_TOKEN, useValue: mockRepository },
      ],
    }).compile();

    useCase = module.get(FindReportByIdUseCase);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });

  it('should return the report when found', async () => {
    const report = new ValidationReport();
    report.id = 'uuid-1';
    mockRepository.findById.mockResolvedValue(report);

    const result = await useCase.execute('uuid-1');

    expect(mockRepository.findById).toHaveBeenCalledWith('uuid-1');
    expect(result).toBe(report);
  });

  it('should return null when not found', async () => {
    mockRepository.findById.mockResolvedValue(null);

    const result = await useCase.execute('uuid-missing');

    expect(result).toBeNull();
  });
});
