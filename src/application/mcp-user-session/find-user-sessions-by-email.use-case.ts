import { Inject, Injectable } from '@nestjs/common';
import { IMcpUserSessionRepository } from '@domain/mcp-user-session/i-mcp-user-session-repository.interface';
import { MCP_USER_SESSION_REPOSITORY_TOKEN } from '@domain/mcp-user-session/mcp-user-session-repository.token';
import { McpUserSession } from '@domain/mcp-user-session/mcp-user-session.entity';
import { IUseCase } from '@shared/domain/interfaces/i-use-case.interface';

@Injectable()
export class FindUserSessionsByEmailUseCase implements IUseCase<string, McpUserSession[]> {
  constructor(
    @Inject(MCP_USER_SESSION_REPOSITORY_TOKEN)
    private readonly repository: IMcpUserSessionRepository,
  ) {}

  execute(email: string): Promise<McpUserSession[]> {
    return this.repository.findByEmail(email);
  }
}
