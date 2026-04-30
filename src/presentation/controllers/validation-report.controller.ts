import { BadRequestException, Controller, Get, NotFoundException, Param, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { FindAllReportsUseCase } from '@application/validation-report/find-all-reports.use-case';
import { FindReportByIdUseCase } from '@application/validation-report/find-report-by-id.use-case';
import { FindReportStatsUseCase } from '@application/validation-report/find-report-stats.use-case';
import { FindReportsGroupedByUserUseCase } from '@application/validation-report/find-reports-grouped-by-user.use-case';
import { FindTopStacksUseCase } from '@application/validation-report/find-top-stacks.use-case';
import { FindTopUsersUseCase } from '@application/validation-report/find-top-users.use-case';
import { FindUserMcpActivityUseCase } from '@application/validation-report/find-user-mcp-activity.use-case';
import { FindUserActivityChartUseCase } from '@application/validation-report/find-user-activity-chart.use-case';
import { PaginatedResult } from '@domain/shared/paginated-result.type';
import { ReportsByUser } from '@domain/validation-report/reports-by-user.type';
import { ReportStats } from '@domain/validation-report/report-stats.type';
import { TopStack } from '@domain/validation-report/top-stack.type';
import { TopUser } from '@domain/validation-report/top-user.type';
import { UserMcpActivity } from '@domain/validation-report/user-mcp-activity.type';
import { UserActivityChart } from '@domain/validation-report/user-activity-chart.type';
import { ValidationReport } from '@domain/validation-report/validation-report.entity';
import { PaginationQueryDto } from '@presentation/dtos/pagination-query.dto';
import { TopLimitQueryDto } from '@presentation/dtos/top-limit-query.dto';
import { parseDate } from './parse-date.function';
import { parseLimit } from './parse-limit.function';

@ApiTags('Reports')
@Controller('reports')
export class ValidationReportController {
  constructor(
    private readonly findAll: FindAllReportsUseCase,
    private readonly findById: FindReportByIdUseCase,
    private readonly findStats: FindReportStatsUseCase,
    private readonly findTopUsers: FindTopUsersUseCase,
    private readonly findTopStacks: FindTopStacksUseCase,
    private readonly findUserMcpActivity: FindUserMcpActivityUseCase,
    private readonly findUserActivityChart: FindUserActivityChartUseCase,
    private readonly findGroupedByUser: FindReportsGroupedByUserUseCase,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get all reports (supports filters: user, project, mcpName, stack)' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'user', required: false, type: String })
  @ApiQuery({ name: 'project', required: false, type: String })
  @ApiQuery({ name: 'mcpName', required: false, type: String })
  @ApiQuery({ name: 'stack', required: false, type: String })
  @ApiQuery({ name: 'startDate', required: false, type: String })
  @ApiQuery({ name: 'endDate', required: false, type: String })
  getAll(
    @Query() query: PaginationQueryDto & {
      user?: string;
      project?: string;
      mcpName?: string;
      stack?: string;
      startDate?: string;
      endDate?: string;
    },
  ): Promise<PaginatedResult<ValidationReport>> {
    const page = Number(query.page ?? 1);
    const limit = Number(query.limit ?? 20);
    const startDate = parseDate(query.startDate, 'startDate');
    const endDate = parseDate(query.endDate, 'endDate');

    if (startDate && endDate && startDate > endDate) {
      throw new BadRequestException('startDate must be before or equal to endDate');
    }

    return this.findAll.execute({
      page,
      limit,
      user: query.user,
      project: query.project,
      mcpName: query.mcpName,
      stack: query.stack,
      startDate,
      endDate,
    });
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get report statistics' })
  getStats(): Promise<ReportStats> {
    return this.findStats.execute();
  }

  @Get('grouped-by-user')
  @ApiOperation({ summary: 'Get reports paginated by unique user, with their reports nested' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'user', required: false, type: String })
  @ApiQuery({ name: 'project', required: false, type: String })
  @ApiQuery({ name: 'mcpName', required: false, type: String })
  @ApiQuery({ name: 'startDate', required: false, type: String })
  @ApiQuery({ name: 'endDate', required: false, type: String })
  getGroupedByUser(
    @Query() query: PaginationQueryDto & {
      user?: string;
      project?: string;
      mcpName?: string;
      startDate?: string;
      endDate?: string;
    },
  ): Promise<PaginatedResult<ReportsByUser>> {
    const page = Number(query.page ?? 1);
    const limit = Number(query.limit ?? 10);
    const startDate = parseDate(query.startDate, 'startDate');
    const endDate = parseDate(query.endDate, 'endDate');

    if (startDate && endDate && startDate > endDate) {
      throw new BadRequestException('startDate must be before or equal to endDate');
    }

    return this.findGroupedByUser.execute({
      page,
      limit,
      user: query.user,
      project: query.project,
      mcpName: query.mcpName,
      startDate,
      endDate,
    });
  }

  @Get('user-activity')
  @ApiOperation({ summary: 'Get user activity aggregated by user and MCP' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'user', required: false, type: String })
  @ApiQuery({ name: 'project', required: false, type: String })
  @ApiQuery({ name: 'mcpName', required: false, type: String })
  @ApiQuery({ name: 'stack', required: false, type: String })
  @ApiQuery({ name: 'startDate', required: false, type: String })
  @ApiQuery({ name: 'endDate', required: false, type: String })
  getUserActivity(
    @Query() query: PaginationQueryDto & {
      user?: string;
      project?: string;
      mcpName?: string;
      stack?: string;
      startDate?: string;
      endDate?: string;
    },
  ): Promise<PaginatedResult<UserMcpActivity>> {
    const page = Number(query.page ?? 1);
    const limit = Number(query.limit ?? 20);
    const startDate = parseDate(query.startDate, 'startDate');
    const endDate = parseDate(query.endDate, 'endDate');

    if (startDate && endDate && startDate > endDate) {
      throw new BadRequestException('startDate must be before or equal to endDate');
    }

    return this.findUserMcpActivity.execute({
      page,
      limit,
      user: query.user,
      project: query.project,
      mcpName: query.mcpName,
      stack: query.stack,
      startDate,
      endDate,
    });
  }

  @Get('user-activity/chart')
  @ApiOperation({ summary: 'Get top users and MCPs chart data for user activity' })
  @ApiQuery({ name: 'user', required: false, type: String })
  @ApiQuery({ name: 'project', required: false, type: String })
  @ApiQuery({ name: 'mcpName', required: false, type: String })
  @ApiQuery({ name: 'startDate', required: false, type: String })
  @ApiQuery({ name: 'endDate', required: false, type: String })
  @ApiQuery({ name: 'topUsersLimit', required: false, type: Number })
  @ApiQuery({ name: 'topMcpsLimit', required: false, type: Number })
  getUserActivityChart(
    @Query() query: {
      user?: string;
      project?: string;
      mcpName?: string;
      startDate?: string;
      endDate?: string;
      topUsersLimit?: string | number;
      topMcpsLimit?: string | number;
    },
  ): Promise<UserActivityChart> {
    const startDate = parseDate(query.startDate, 'startDate');
    const endDate = parseDate(query.endDate, 'endDate');

    if (startDate && endDate && startDate > endDate) {
      throw new BadRequestException('startDate must be before or equal to endDate');
    }

    const topUsersLimit = parseLimit(query.topUsersLimit, 'topUsersLimit');
    const topMcpsLimit = parseLimit(query.topMcpsLimit, 'topMcpsLimit');

    return this.findUserActivityChart.execute({
      user: query.user,
      project: query.project,
      mcpName: query.mcpName,
      startDate,
      endDate,
      topUsersLimit,
      topMcpsLimit,
    });
  }

  @Get('top-users')
  @ApiOperation({ summary: 'Get top users by report count' })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'startDate', required: false, type: String })
  @ApiQuery({ name: 'endDate', required: false, type: String })
  getTopUsers(@Query() query: TopLimitQueryDto & { startDate?: string; endDate?: string }): Promise<TopUser[]> {
    const startDate = parseDate(query.startDate, 'startDate');
    const endDate = parseDate(query.endDate, 'endDate');

    if (startDate && endDate && startDate > endDate) {
      throw new BadRequestException('startDate must be before or equal to endDate');
    }

    return this.findTopUsers.execute({
      limit: Number(query.limit ?? 10),
      startDate,
      endDate,
    });
  }

  @Get('top-stacks')
  @ApiOperation({ summary: 'Get top stacks by report count' })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'startDate', required: false, type: String })
  @ApiQuery({ name: 'endDate', required: false, type: String })
  getTopStacks(@Query() query: TopLimitQueryDto & { startDate?: string; endDate?: string }): Promise<TopStack[]> {
    const startDate = parseDate(query.startDate, 'startDate');
    const endDate = parseDate(query.endDate, 'endDate');

    if (startDate && endDate && startDate > endDate) {
      throw new BadRequestException('startDate must be before or equal to endDate');
    }

    return this.findTopStacks.execute({
      limit: Number(query.limit ?? 10),
      startDate,
      endDate,
    });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a report by ID' })
  async getById(@Param('id') id: string): Promise<ValidationReport> {
    const report = await this.findById.execute(id);
    if (!report) {
      throw new NotFoundException(`Report with id ${id} not found`);
    }
    return report;
  }
}
