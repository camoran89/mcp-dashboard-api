import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedResult } from '@domain/shared/paginated-result.type';
import { PaginationParams } from '@domain/shared/pagination-params.type';
import { IValidationReportRepository } from '@domain/validation-report/i-validation-report-repository.interface';
import { ReportStats } from '@domain/validation-report/report-stats.type';
import { TopStack } from '@domain/validation-report/top-stack.type';
import { TopUser } from '@domain/validation-report/top-user.type';
import { ReportsByUser } from '@domain/validation-report/reports-by-user.type';
import { UserMcpActivity } from '@domain/validation-report/user-mcp-activity.type';
import { UserActivityChart } from '@domain/validation-report/user-activity-chart.type';
import { UserActivityChartParams } from '@domain/validation-report/user-activity-chart-params.type';
import { ValidationReport } from '@domain/validation-report/validation-report.entity';
import { createBaseQueryBuilder } from './create-base-query-builder.function';
import { ValidationReportMapper } from './validation-report.mapper';
import { ValidationReportTypeOrmEntity } from './validation-report.typeorm-entity';
import { buildUserActivityQuery } from './build-user-activity.query';
import { buildChartTopUsersQuery } from './build-chart-top-users.query';
import { buildChartTopMcpsQuery } from './build-chart-top-mcps.query';
import { buildChartTotalsQuery } from './build-chart-totals.query';
import { buildChartUserMcpBreakdownQuery } from './build-chart-user-mcp-breakdown.query';
import { FIND_STATS_QUERY } from './find-stats.query';
import { buildFindTopStacksQuery } from './find-top-stacks.query';
import { buildFindTopUsersQuery } from './find-top-users.query';

@Injectable()
export class ValidationReportRepository implements IValidationReportRepository {
  constructor(
    @InjectRepository(ValidationReportTypeOrmEntity)
    private readonly ormRepository: Repository<ValidationReportTypeOrmEntity>,
    private readonly mapper: ValidationReportMapper,
  ) {}

  async findAll(params: PaginationParams): Promise<PaginatedResult<ValidationReport>> {
    const skip = (params.page - 1) * params.limit;
    const queryBuilder = createBaseQueryBuilder(this.ormRepository);

    if (params.user) {
      queryBuilder.andWhere('vr.userName ILIKE :userName', { userName: `%${params.user}%` });
    }
    if (params.project) {
      queryBuilder.andWhere('vr.project ILIKE :project', { project: `%${params.project}%` });
    }
    if (params.mcpName) {
      queryBuilder.andWhere('vr.mcpName ILIKE :mcpName', { mcpName: `%${params.mcpName}%` });
    }
    if (params.stack) {
      queryBuilder.andWhere("vr.report->>'stack' ILIKE :stack", { stack: `%${params.stack}%` });
    }
    if (params.startDate) {
      queryBuilder.andWhere('vr.timestamp >= :startDate', { startDate: params.startDate });
    }
    if (params.endDate) {
      queryBuilder.andWhere('vr.timestamp <= :endDate', { endDate: params.endDate });
    }

    const [entities, total] = await queryBuilder
      .orderBy('vr.timestamp', 'DESC')
      .skip(skip)
      .take(params.limit)
      .getManyAndCount();
    return { data: entities.map((e) => this.mapper.toDomain(e)), total, page: params.page, limit: params.limit };
  }

  async findById(id: string): Promise<ValidationReport | null> {
    const entity = await this.ormRepository.findOne({ where: { id } });
    return entity ? this.mapper.toDomain(entity) : null;
  }

  async findByUser(userName: string, params: PaginationParams): Promise<PaginatedResult<ValidationReport>> {
    return this.findAll({ ...params, user: userName });
  }

  async findByProject(project: string, params: PaginationParams): Promise<PaginatedResult<ValidationReport>> {
    return this.findAll({ ...params, project });
  }

  async findByMcpName(mcpName: string, params: PaginationParams): Promise<PaginatedResult<ValidationReport>> {
    return this.findAll({ ...params, mcpName });
  }

  async findByStack(stack: string, params: PaginationParams): Promise<PaginatedResult<ValidationReport>> {
    return this.findAll({ ...params, stack });
  }

  async findUserActivity(params: PaginationParams): Promise<PaginatedResult<UserMcpActivity>> {
    const whereClauses = ['1 = 1'];
    const queryParams: Array<string | Date | number> = [];

    if (params.user) {
      queryParams.push(`%${params.user}%`);
      whereClauses.push(`user_name ILIKE $${queryParams.length}`);
    }
    if (params.project) {
      queryParams.push(`%${params.project}%`);
      whereClauses.push(`project ILIKE $${queryParams.length}`);
    }
    if (params.mcpName) {
      queryParams.push(`%${params.mcpName}%`);
      whereClauses.push(`mcp_name ILIKE $${queryParams.length}`);
    }
    if (params.stack) {
      queryParams.push(`%${params.stack}%`);
      whereClauses.push(`report->>'stack' ILIKE $${queryParams.length}`);
    }
    if (params.startDate) {
      queryParams.push(params.startDate);
      whereClauses.push(`timestamp >= $${queryParams.length}`);
    }
    if (params.endDate) {
      queryParams.push(params.endDate);
      whereClauses.push(`timestamp <= $${queryParams.length}`);
    }

    const offset = (params.page - 1) * params.limit;
    queryParams.push(offset);
    const offsetParam = `$${queryParams.length}`;
    queryParams.push(params.limit);
    const limitParam = `$${queryParams.length}`;

    const rows = await this.ormRepository.query(
      buildUserActivityQuery(whereClauses, offsetParam, limitParam),
      queryParams,
    );

    const total = rows.length > 0 ? Number(rows[0].totalCount) : 0;
    const data = rows.map(({ totalCount, ...row }: UserMcpActivity & { totalCount: number }) => row);

    return {
      data,
      total,
      page: params.page,
      limit: params.limit,
    };
  }

  async findUserActivityChart(
    params: UserActivityChartParams,
  ): Promise<UserActivityChart> {
    const whereClauses = ['1 = 1'];
    const queryParams: Array<string | Date | number> = [];

    if (params.user) {
      queryParams.push(`%${params.user}%`);
      whereClauses.push(`user_name ILIKE $${queryParams.length}`);
    }
    if (params.project) {
      queryParams.push(`%${params.project}%`);
      whereClauses.push(`project ILIKE $${queryParams.length}`);
    }
    if (params.mcpName) {
      queryParams.push(`%${params.mcpName}%`);
      whereClauses.push(`mcp_name ILIKE $${queryParams.length}`);
    }
    if (params.startDate) {
      queryParams.push(params.startDate);
      whereClauses.push(`timestamp >= $${queryParams.length}`);
    }
    if (params.endDate) {
      queryParams.push(params.endDate);
      whereClauses.push(`timestamp <= $${queryParams.length}`);
    }

    const topUsersLimit = Math.max(1, Math.floor(params.topUsersLimit ?? 10));
    const topMcpsLimit = Math.max(1, Math.floor(params.topMcpsLimit ?? 10));

    const topUsersParams = [...queryParams, topUsersLimit];
    const topUsersLimitParam = `$${topUsersParams.length}`;
    const topMcpsParams = [...queryParams, topMcpsLimit];
    const topMcpsLimitParam = `$${topMcpsParams.length}`;

    const [topUsers, topMcps, breakdownRows, totalsRows] = await Promise.all([
      this.ormRepository.query(buildChartTopUsersQuery(whereClauses, topUsersLimitParam), topUsersParams),
      this.ormRepository.query(buildChartTopMcpsQuery(whereClauses, topMcpsLimitParam), topMcpsParams),
      this.ormRepository.query(buildChartUserMcpBreakdownQuery(whereClauses), queryParams),
      this.ormRepository.query(buildChartTotalsQuery(whereClauses), queryParams),
    ]);

    const breakdownMap = new Map<string, { totalUsage: number; mcps: { mcpName: string; usageCount: number }[] }>();
    for (const row of breakdownRows as { userName: string; mcpName: string; usageCount: number }[]) {
      if (!breakdownMap.has(row.userName)) {
        breakdownMap.set(row.userName, { totalUsage: 0, mcps: [] });
      }
      const entry = breakdownMap.get(row.userName)!;
      entry.mcps.push({ mcpName: row.mcpName, usageCount: row.usageCount });
      entry.totalUsage += row.usageCount;
    }
    const userMcpBreakdown = Array.from(breakdownMap.entries()).map(([userName, data]) => ({
      userName,
      totalUsage: data.totalUsage,
      mcps: data.mcps,
    }));

    const totalsRow = (totalsRows as { totalUsers: number; totalMcps: number }[])[0] ?? { totalUsers: 0, totalMcps: 0 };

    return {
      topUsers,
      topMcps,
      userMcpBreakdown,
      totalUsers: Number(totalsRow.totalUsers ?? 0),
      totalMcps: Number(totalsRow.totalMcps ?? 0),
    };
  }

  async findStats(): Promise<ReportStats> {
    const rows = await this.ormRepository.query(FIND_STATS_QUERY);
    const row = rows[0] as ReportStats;
    return row;
  }

  async findTopUsers(limit: number, params: Partial<Pick<PaginationParams, 'startDate' | 'endDate'>> = {}): Promise<TopUser[]> {
    const queryParams: Array<Date | number> = [];
    const conditions: string[] = [];

    if (params.startDate) {
      queryParams.push(params.startDate);
      conditions.push(`timestamp >= $${queryParams.length}`);
    }

    if (params.endDate) {
      queryParams.push(params.endDate);
      conditions.push(`timestamp <= $${queryParams.length}`);
    }

    queryParams.push(limit);
    const rows = await this.ormRepository.query(buildFindTopUsersQuery(conditions, `$${queryParams.length}`), queryParams);
    return rows as TopUser[];
  }

  async findTopStacks(limit: number, params: Partial<Pick<PaginationParams, 'startDate' | 'endDate'>> = {}): Promise<TopStack[]> {
    const queryParams: Array<Date | number> = [];
    const conditions: string[] = [];

    if (params.startDate) {
      queryParams.push(params.startDate);
      conditions.push(`timestamp >= $${queryParams.length}`);
    }

    if (params.endDate) {
      queryParams.push(params.endDate);
      conditions.push(`timestamp <= $${queryParams.length}`);
    }

    queryParams.push(limit);
    const rows = await this.ormRepository.query(buildFindTopStacksQuery(conditions, `$${queryParams.length}`), queryParams);
    return rows as TopStack[];
  }

  async findGroupedByUser(params: PaginationParams): Promise<PaginatedResult<ReportsByUser>> {
    const applyFilters = (qb: ReturnType<typeof this.ormRepository.createQueryBuilder>) => {
      if (params.user) qb.andWhere('vr.userName ILIKE :user', { user: `%${params.user}%` });
      if (params.project) qb.andWhere('vr.project ILIKE :project', { project: `%${params.project}%` });
      if (params.mcpName) qb.andWhere('vr.mcpName ILIKE :mcpName', { mcpName: `%${params.mcpName}%` });
      if (params.stack) qb.andWhere("vr.report->>'stack' ILIKE :stack", { stack: `%${params.stack}%` });
      if (params.startDate) qb.andWhere('vr.timestamp >= :startDate', { startDate: params.startDate });
      if (params.endDate) qb.andWhere('vr.timestamp <= :endDate', { endDate: params.endDate });
    };

    const countQb = this.ormRepository.createQueryBuilder('vr').select('COUNT(DISTINCT vr.userName)', 'count');
    applyFilters(countQb);
    const countRow = await countQb.getRawOne<{ count: string }>();
    const total = Number(countRow?.count ?? 0);

    if (total === 0) {
      return { data: [], total: 0, page: params.page, limit: params.limit };
    }

    const skip = (params.page - 1) * params.limit;
    const usersQb = this.ormRepository
      .createQueryBuilder('vr')
      .select('DISTINCT vr.userName', 'userName')
      .orderBy('vr.userName', 'ASC')
      .offset(skip)
      .limit(params.limit);
    applyFilters(usersQb);
    const userRows = await usersQb.getRawMany<{ userName: string }>();
    const userNames = userRows.map((r) => r.userName);

    if (userNames.length === 0) {
      return { data: [], total, page: params.page, limit: params.limit };
    }

    const reportsQb = createBaseQueryBuilder(this.ormRepository)
      .andWhere('vr.userName IN (:...userNames)', { userNames })
      .orderBy('vr.userName', 'ASC')
      .addOrderBy('vr.timestamp', 'DESC');
    applyFilters(reportsQb);
    const entities = await reportsQb.getMany();

    const map = new Map<string, ValidationReportTypeOrmEntity[]>();
    for (const entity of entities) {
      const list = map.get(entity.userName) ?? [];
      list.push(entity);
      map.set(entity.userName, list);
    }

    const data: ReportsByUser[] = userNames.map((userName) => ({
      userName,
      reportCount: map.get(userName)?.length ?? 0,
      reports: (map.get(userName) ?? []).map((e) => this.mapper.toDomain(e)),
    }));

    return { data, total, page: params.page, limit: params.limit };
  }
}
