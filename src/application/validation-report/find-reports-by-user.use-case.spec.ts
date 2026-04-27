import { Test, TestingModule } from '@nestjs/testing';
import { FindReportsByUserUseCase } from './find-reports-by-user.use-case';
import { VALIDATION_REPORT_REPOSITORY_TOKEN } from '@domain/validation-report/validation-report-repository.token';

describe('FindReportsByUserUseCase', () => {
  let useCase: FindReportsByUserUseCase;
  const mockRepository = { findByUser: jest.fn() };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FindReportsByUserUseCase,
        { provide: VALIDATION_REPORT_REPOSITORY_TOKEN, useValue: mockRepository },
      ],
    }).compile();

    useCase = module.get(FindReportsByUserUseCase);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });

  it('should call repository.findByUser with correct params', async () => {
    mockRepository.findByUser.mockResolvedValue({ data: [], total: 0, page: 1, limit: 10 });

    await useCase.execute({ userName: 'alice', page: 1, limit: 10 });

    expect(mockRepository.findByUser).toHaveBeenCalledWith('alice', { page: 1, limit: 10 });
  });
});
