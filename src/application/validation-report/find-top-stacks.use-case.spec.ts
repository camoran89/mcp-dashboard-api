import { Test, TestingModule } from '@nestjs/testing';
import { FindTopStacksUseCase } from './find-top-stacks.use-case';
import { VALIDATION_REPORT_REPOSITORY_TOKEN } from '@domain/validation-report/validation-report-repository.token';

describe('FindTopStacksUseCase', () => {
  let useCase: FindTopStacksUseCase;
  const mockRepository = { findTopStacks: jest.fn() };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FindTopStacksUseCase,
        { provide: VALIDATION_REPORT_REPOSITORY_TOKEN, useValue: mockRepository },
      ],
    }).compile();

    useCase = module.get(FindTopStacksUseCase);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });

  it('should call repository.findTopStacks with limit', async () => {
    mockRepository.findTopStacks.mockResolvedValue([]);

    await useCase.execute(10);

    expect(mockRepository.findTopStacks).toHaveBeenCalledWith(10);
  });
});
