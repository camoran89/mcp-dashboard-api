import { Test, TestingModule } from '@nestjs/testing';
import { FindActiveSessionsUseCase } from './find-active-sessions.use-case';
import { MCP_SESSION_REPOSITORY_TOKEN } from '@domain/mcp-session/mcp-session-repository.token';

describe('FindActiveSessionsUseCase', () => {
  let useCase: FindActiveSessionsUseCase;
  const mockRepository = { findActive: jest.fn() };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FindActiveSessionsUseCase,
        { provide: MCP_SESSION_REPOSITORY_TOKEN, useValue: mockRepository },
      ],
    }).compile();

    useCase = module.get(FindActiveSessionsUseCase);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });

  it('should call repository.findActive with withinHours', async () => {
    mockRepository.findActive.mockResolvedValue([]);

    await useCase.execute(24);

    expect(mockRepository.findActive).toHaveBeenCalledWith(24);
  });
});
