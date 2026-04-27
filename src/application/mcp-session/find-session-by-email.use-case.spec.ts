import { Test, TestingModule } from '@nestjs/testing';
import { FindSessionByEmailUseCase } from './find-session-by-email.use-case';
import { MCP_SESSION_REPOSITORY_TOKEN } from '@domain/mcp-session/mcp-session-repository.token';
import { McpSession } from '@domain/mcp-session/mcp-session.entity';

describe('FindSessionByEmailUseCase', () => {
  let useCase: FindSessionByEmailUseCase;
  const mockRepository = { findByEmail: jest.fn() };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FindSessionByEmailUseCase,
        { provide: MCP_SESSION_REPOSITORY_TOKEN, useValue: mockRepository },
      ],
    }).compile();

    useCase = module.get(FindSessionByEmailUseCase);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });

  it('should return session when found', async () => {
    const session = new McpSession();
    mockRepository.findByEmail.mockResolvedValue(session);

    const result = await useCase.execute('user@satrack.com');

    expect(mockRepository.findByEmail).toHaveBeenCalledWith('user@satrack.com');
    expect(result).toBe(session);
  });

  it('should return null when not found', async () => {
    mockRepository.findByEmail.mockResolvedValue(null);

    const result = await useCase.execute('missing@satrack.com');

    expect(result).toBeNull();
  });
});
