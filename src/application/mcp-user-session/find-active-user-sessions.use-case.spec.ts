import { Test, TestingModule } from '@nestjs/testing';
import { FindActiveUserSessionsUseCase } from './find-active-user-sessions.use-case';
import { MCP_USER_SESSION_REPOSITORY_TOKEN } from '@domain/mcp-user-session/mcp-user-session-repository.token';

describe('FindActiveUserSessionsUseCase', () => {
  let useCase: FindActiveUserSessionsUseCase;
  const mockRepository = { findActive: jest.fn() };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FindActiveUserSessionsUseCase,
        { provide: MCP_USER_SESSION_REPOSITORY_TOKEN, useValue: mockRepository },
      ],
    }).compile();

    useCase = module.get(FindActiveUserSessionsUseCase);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });

  it('should return active sessions from repository', async () => {
    mockRepository.findActive.mockResolvedValue([]);

    const result = await useCase.execute();

    expect(mockRepository.findActive).toHaveBeenCalledTimes(1);
    expect(result).toEqual([]);
  });
});
