import { PaginatedResult } from '@domain/shared/paginated-result.type';
import { PaginationParams } from '@domain/shared/pagination-params.type';
import { ReportsByUser } from './reports-by-user.type';
import { ReportStats } from './report-stats.type';
import { TopStack } from './top-stack.type';
import { TopUser } from './top-user.type';
import { UserActivityChart } from './user-activity-chart.type';
import { UserActivityChartParams } from './user-activity-chart-params.type';
import { UserMcpActivity } from './user-mcp-activity.type';
import { ValidationReport } from './validation-report.entity';

export interface IValidationReportRepository {
  findAll(params: PaginationParams): Promise<PaginatedResult<ValidationReport>>;
  findById(id: string): Promise<ValidationReport | null>;
  findByUser(userName: string, params: PaginationParams): Promise<PaginatedResult<ValidationReport>>;
  findByProject(project: string, params: PaginationParams): Promise<PaginatedResult<ValidationReport>>;
  findByMcpName(mcpName: string, params: PaginationParams): Promise<PaginatedResult<ValidationReport>>;
  findByStack(stack: string, params: PaginationParams): Promise<PaginatedResult<ValidationReport>>;
  findGroupedByUser(params: PaginationParams): Promise<PaginatedResult<ReportsByUser>>;
  findUserActivity(params: PaginationParams): Promise<PaginatedResult<UserMcpActivity>>;
  findUserActivityChart(params: UserActivityChartParams): Promise<UserActivityChart>;
  findStats(): Promise<ReportStats>;
  findTopUsers(limit: number, params?: Partial<Pick<PaginationParams, 'startDate' | 'endDate'>>): Promise<TopUser[]>;
  findTopStacks(limit: number, params?: Partial<Pick<PaginationParams, 'startDate' | 'endDate'>>): Promise<TopStack[]>;
}
