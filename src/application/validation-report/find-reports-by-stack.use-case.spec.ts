import { Test, TestingModule } from '@nestjs/testing';
import { FindReportsByStackUseCase } from './find-reports-by-stack.use-case';
import { VALIDATION_REPORT_REPOSITORY_TOKEN } from '@domain/validation-report/validation-report-repository.token';

describe('FindReportsByStackUseCase', () => {
  let useCase: FindReportsByStackUseCase;
  const mockRepository = { findByStack: jest.fn() };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FindReportsByStackUseCase,
        { provide: VALIDATION_REPORT_REPOSITORY_TOKEN, useValue: mockRepository },
      ],
    }).compile();

    useCase = module.get(FindReportsByStackUseCase);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });

  it('should call repository.findByStack with correct params', async () => {
    mockRepository.findByStack.mockResolvedValue({ data: [], total: 0, page: 1, limit: 10 });

    await useCase.execute({ stack: 'nestjs', page: 1, limit: 10 });

    expect(mockRepository.findByStack).toHaveBeenCalledWith('nestjs', { page: 1, limit: 10 });
  });
});
