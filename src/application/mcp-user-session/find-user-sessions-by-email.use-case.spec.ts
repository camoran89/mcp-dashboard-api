import { Test, TestingModule } from '@nestjs/testing';
import { FindUserSessionsByEmailUseCase } from './find-user-sessions-by-email.use-case';
import { MCP_USER_SESSION_REPOSITORY_TOKEN } from '@domain/mcp-user-session/mcp-user-session-repository.token';

describe('FindUserSessionsByEmailUseCase', () => {
  let useCase: FindUserSessionsByEmailUseCase;
  const mockRepository = { findByEmail: jest.fn() };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FindUserSessionsByEmailUseCase,
        { provide: MCP_USER_SESSION_REPOSITORY_TOKEN, useValue: mockRepository },
      ],
    }).compile();

    useCase = module.get(FindUserSessionsByEmailUseCase);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });

  it('should call repository.findByEmail with email', async () => {
    mockRepository.findByEmail.mockResolvedValue([]);

    await useCase.execute('user@satrack.com');

    expect(mockRepository.findByEmail).toHaveBeenCalledWith('user@satrack.com');
  });
});
