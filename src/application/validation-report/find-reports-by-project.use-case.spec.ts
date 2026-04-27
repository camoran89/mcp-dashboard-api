import { Test, TestingModule } from '@nestjs/testing';
import { FindReportsByProjectUseCase } from './find-reports-by-project.use-case';
import { VALIDATION_REPORT_REPOSITORY_TOKEN } from '@domain/validation-report/validation-report-repository.token';

describe('FindReportsByProjectUseCase', () => {
  let useCase: FindReportsByProjectUseCase;
  const mockRepository = { findByProject: jest.fn() };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FindReportsByProjectUseCase,
        { provide: VALIDATION_REPORT_REPOSITORY_TOKEN, useValue: mockRepository },
      ],
    }).compile();

    useCase = module.get(FindReportsByProjectUseCase);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });

  it('should call repository.findByProject with correct params', async () => {
    mockRepository.findByProject.mockResolvedValue({ data: [], total: 0, page: 2, limit: 5 });

    await useCase.execute({ project: 'my-api', page: 2, limit: 5 });

    expect(mockRepository.findByProject).toHaveBeenCalledWith('my-api', { page: 2, limit: 5 });
  });
});
