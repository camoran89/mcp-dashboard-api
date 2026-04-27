import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FindActiveUserSessionsUseCase } from '@application/mcp-user-session/find-active-user-sessions.use-case';
import { FindAllUserSessionsUseCase } from '@application/mcp-user-session/find-all-user-sessions.use-case';
import { FindUserSessionByIdUseCase } from '@application/mcp-user-session/find-user-session-by-id.use-case';
import { FindUserSessionsByEmailUseCase } from '@application/mcp-user-session/find-user-sessions-by-email.use-case';
import { MCP_USER_SESSION_REPOSITORY_TOKEN } from '@domain/mcp-user-session/mcp-user-session-repository.token';
import { McpUserSessionMapper } from '@infrastructure/persistence/mcp-user-session/mcp-user-session.mapper';
import { McpUserSessionRepository } from '@infrastructure/persistence/mcp-user-session/mcp-user-session.repository';
import { McpUserSessionTypeOrmEntity } from '@infrastructure/persistence/mcp-user-session/mcp-user-session.typeorm-entity';
import { McpUserSessionController } from '@presentation/controllers/mcp-user-session.controller';

@Module({
  imports: [TypeOrmModule.forFeature([McpUserSessionTypeOrmEntity])],
  providers: [
    McpUserSessionMapper,
    { provide: MCP_USER_SESSION_REPOSITORY_TOKEN, useClass: McpUserSessionRepository },
    FindAllUserSessionsUseCase,
    FindUserSessionByIdUseCase,
    FindUserSessionsByEmailUseCase,
    FindActiveUserSessionsUseCase,
  ],
  controllers: [McpUserSessionController],
})
export class McpUserSessionModule {}
