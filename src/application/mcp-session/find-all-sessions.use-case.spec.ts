import { Test, TestingModule } from '@nestjs/testing';
import { FindAllSessionsUseCase } from './find-all-sessions.use-case';
import { MCP_SESSION_REPOSITORY_TOKEN } from '@domain/mcp-session/mcp-session-repository.token';
import { McpSession } from '@domain/mcp-session/mcp-session.entity';

describe('FindAllSessionsUseCase', () => {
  let useCase: FindAllSessionsUseCase;
  const mockRepository = { findAll: jest.fn() };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FindAllSessionsUseCase,
        { provide: MCP_SESSION_REPOSITORY_TOKEN, useValue: mockRepository },
      ],
    }).compile();

    useCase = module.get(FindAllSessionsUseCase);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });

  it('should return sessions from repository', async () => {
    const sessions: McpSession[] = [Object.assign(new McpSession(), { email: 'a@a.com' })];
    mockRepository.findAll.mockResolvedValue(sessions);

    const result = await useCase.execute();

    expect(mockRepository.findAll).toHaveBeenCalledTimes(1);
    expect(result).toBe(sessions);
  });
});
