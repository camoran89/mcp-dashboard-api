import { Inject, Injectable } from '@nestjs/common';
import { IMcpUserSessionRepository } from '@domain/mcp-user-session/i-mcp-user-session-repository.interface';
import { MCP_USER_SESSION_REPOSITORY_TOKEN } from '@domain/mcp-user-session/mcp-user-session-repository.token';
import { McpUserSession } from '@domain/mcp-user-session/mcp-user-session.entity';
import { IUseCase } from '@shared/domain/interfaces/i-use-case.interface';

@Injectable()
export class FindUserSessionByIdUseCase implements IUseCase<string, McpUserSession | null> {
  constructor(
    @Inject(MCP_USER_SESSION_REPOSITORY_TOKEN)
    private readonly repository: IMcpUserSessionRepository,
  ) {}

  execute(id: string): Promise<McpUserSession | null> {
    return this.repository.findById(id);
  }
}
