import { Test, TestingModule } from '@nestjs/testing';
import { FindTopUsersUseCase } from './find-top-users.use-case';
import { VALIDATION_REPORT_REPOSITORY_TOKEN } from '@domain/validation-report/validation-report-repository.token';

describe('FindTopUsersUseCase', () => {
  let useCase: FindTopUsersUseCase;
  const mockRepository = { findTopUsers: jest.fn() };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FindTopUsersUseCase,
        { provide: VALIDATION_REPORT_REPOSITORY_TOKEN, useValue: mockRepository },
      ],
    }).compile();

    useCase = module.get(FindTopUsersUseCase);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });

  it('should call repository.findTopUsers with limit', async () => {
    mockRepository.findTopUsers.mockResolvedValue([]);

    await useCase.execute(5);

    expect(mockRepository.findTopUsers).toHaveBeenCalledWith(5);
  });
});
