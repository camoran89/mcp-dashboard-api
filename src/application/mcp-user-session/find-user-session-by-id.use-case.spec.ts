import { Test, TestingModule } from '@nestjs/testing';
import { FindUserSessionByIdUseCase } from './find-user-session-by-id.use-case';
import { MCP_USER_SESSION_REPOSITORY_TOKEN } from '@domain/mcp-user-session/mcp-user-session-repository.token';
import { McpUserSession } from '@domain/mcp-user-session/mcp-user-session.entity';

describe('FindUserSessionByIdUseCase', () => {
  let useCase: FindUserSessionByIdUseCase;
  const mockRepository = { findById: jest.fn() };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FindUserSessionByIdUseCase,
        { provide: MCP_USER_SESSION_REPOSITORY_TOKEN, useValue: mockRepository },
      ],
    }).compile();

    useCase = module.get(FindUserSessionByIdUseCase);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });

  it('should return session when found', async () => {
    const session = new McpUserSession();
    session.id = 'uuid-1';
    mockRepository.findById.mockResolvedValue(session);

    const result = await useCase.execute('uuid-1');

    expect(mockRepository.findById).toHaveBeenCalledWith('uuid-1');
    expect(result).toBe(session);
  });

  it('should return null when not found', async () => {
    mockRepository.findById.mockResolvedValue(null);

    const result = await useCase.execute('uuid-missing');

    expect(result).toBeNull();
  });
});
