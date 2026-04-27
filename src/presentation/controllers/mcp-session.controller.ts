import { Controller, Get, NotFoundException, Param, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { FindActiveSessionsUseCase } from '@application/mcp-session/find-active-sessions.use-case';
import { FindAllSessionsUseCase } from '@application/mcp-session/find-all-sessions.use-case';
import { FindSessionByEmailUseCase } from '@application/mcp-session/find-session-by-email.use-case';
import { McpSession } from '@domain/mcp-session/mcp-session.entity';
import { FilterByEmailQueryDto } from '@presentation/dtos/filter-by-email-query.dto';

@ApiTags('Sessions')
@Controller('sessions')
export class McpSessionController {
  constructor(
    private readonly findAll: FindAllSessionsUseCase,
    private readonly findByEmail: FindSessionByEmailUseCase,
    private readonly findActive: FindActiveSessionsUseCase,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get all sessions (optional filter by email)' })
  @ApiQuery({ name: 'email', required: false, type: String })
  getAll(@Query() query: FilterByEmailQueryDto): Promise<McpSession[]> {
    if (query.email) {
      return this.findByEmail.execute(query.email).then((s) => (s ? [s] : []));
    }
    return this.findAll.execute();
  }

  @Get('active')
  @ApiOperation({ summary: 'Get active sessions in the last N hours (default 12)' })
  @ApiQuery({ name: 'hours', required: false, type: Number })
  getActive(@Query('hours') hours?: string): Promise<McpSession[]> {
    return this.findActive.execute(Number(hours ?? 12));
  }

  @Get(':email')
  @ApiOperation({ summary: 'Get session by email' })
  async getByEmail(@Param('email') email: string): Promise<McpSession> {
    const session = await this.findByEmail.execute(email);
    if (!session) {
      throw new NotFoundException(`Session for email ${email} not found`);
    }
    return session;
  }
}
