import { Test, TestingModule } from '@nestjs/testing';
import { FindAllUserSessionsUseCase } from './find-all-user-sessions.use-case';
import { MCP_USER_SESSION_REPOSITORY_TOKEN } from '@domain/mcp-user-session/mcp-user-session-repository.token';

describe('FindAllUserSessionsUseCase', () => {
  let useCase: FindAllUserSessionsUseCase;
  const mockRepository = { findAll: jest.fn() };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FindAllUserSessionsUseCase,
        { provide: MCP_USER_SESSION_REPOSITORY_TOKEN, useValue: mockRepository },
      ],
    }).compile();

    useCase = module.get(FindAllUserSessionsUseCase);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });

  it('should return all user sessions from repository', async () => {
    mockRepository.findAll.mockResolvedValue([]);

    const result = await useCase.execute();

    expect(mockRepository.findAll).toHaveBeenCalledTimes(1);
    expect(result).toEqual([]);
  });
});
