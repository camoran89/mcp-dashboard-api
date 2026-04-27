import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FindActiveSessionsUseCase } from '@application/mcp-session/find-active-sessions.use-case';
import { FindAllSessionsUseCase } from '@application/mcp-session/find-all-sessions.use-case';
import { FindSessionByEmailUseCase } from '@application/mcp-session/find-session-by-email.use-case';
import { MCP_SESSION_REPOSITORY_TOKEN } from '@domain/mcp-session/mcp-session-repository.token';
import { McpSessionMapper } from '@infrastructure/persistence/mcp-session/mcp-session.mapper';
import { McpSessionRepository } from '@infrastructure/persistence/mcp-session/mcp-session.repository';
import { McpSessionTypeOrmEntity } from '@infrastructure/persistence/mcp-session/mcp-session.typeorm-entity';
import { McpSessionController } from '@presentation/controllers/mcp-session.controller';

@Module({
  imports: [TypeOrmModule.forFeature([McpSessionTypeOrmEntity])],
  providers: [
    McpSessionMapper,
    { provide: MCP_SESSION_REPOSITORY_TOKEN, useClass: McpSessionRepository },
    FindAllSessionsUseCase,
    FindSessionByEmailUseCase,
    FindActiveSessionsUseCase,
  ],
  controllers: [McpSessionController],
})
export class McpSessionModule {}
