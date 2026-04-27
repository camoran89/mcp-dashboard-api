import { Controller, Get, NotFoundException, Param, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { FindActiveUserSessionsUseCase } from '@application/mcp-user-session/find-active-user-sessions.use-case';
import { FindAllUserSessionsUseCase } from '@application/mcp-user-session/find-all-user-sessions.use-case';
import { FindUserSessionByIdUseCase } from '@application/mcp-user-session/find-user-session-by-id.use-case';
import { FindUserSessionsByEmailUseCase } from '@application/mcp-user-session/find-user-sessions-by-email.use-case';
import { McpUserSession } from '@domain/mcp-user-session/mcp-user-session.entity';
import { FilterByEmailQueryDto } from '@presentation/dtos/filter-by-email-query.dto';

@ApiTags('User Sessions')
@Controller('user-sessions')
export class McpUserSessionController {
  constructor(
    private readonly findAll: FindAllUserSessionsUseCase,
    private readonly findById: FindUserSessionByIdUseCase,
    private readonly findByEmail: FindUserSessionsByEmailUseCase,
    private readonly findActive: FindActiveUserSessionsUseCase,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get all user sessions (optional filter by email)' })
  @ApiQuery({ name: 'email', required: false, type: String })
  getAll(@Query() query: FilterByEmailQueryDto): Promise<McpUserSession[]> {
    if (query.email) {
      return this.findByEmail.execute(query.email);
    }
    return this.findAll.execute();
  }

  @Get('active')
  @ApiOperation({ summary: 'Get active user sessions' })
  getActive(): Promise<McpUserSession[]> {
    return this.findActive.execute();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user session by ID' })
  async getById(@Param('id') id: string): Promise<McpUserSession> {
    const session = await this.findById.execute(id);
    if (!session) {
      throw new NotFoundException(`User session with id ${id} not found`);
    }
    return session;
  }
}
