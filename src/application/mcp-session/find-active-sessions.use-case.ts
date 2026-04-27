import { Inject, Injectable } from '@nestjs/common';
import { IMcpSessionRepository } from '@domain/mcp-session/i-mcp-session-repository.interface';
import { MCP_SESSION_REPOSITORY_TOKEN } from '@domain/mcp-session/mcp-session-repository.token';
import { McpSession } from '@domain/mcp-session/mcp-session.entity';
import { IUseCase } from '@shared/domain/interfaces/i-use-case.interface';

@Injectable()
export class FindActiveSessionsUseCase implements IUseCase<number, McpSession[]> {
  constructor(
    @Inject(MCP_SESSION_REPOSITORY_TOKEN)
    private readonly repository: IMcpSessionRepository,
  ) {}

  execute(withinHours: number): Promise<McpSession[]> {
    return this.repository.findActive(withinHours);
  }
}
