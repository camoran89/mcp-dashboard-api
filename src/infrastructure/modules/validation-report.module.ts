import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FindAllReportsUseCase } from '@application/validation-report/find-all-reports.use-case';
import { FindReportByIdUseCase } from '@application/validation-report/find-report-by-id.use-case';
import { FindReportsByMcpNameUseCase } from '@application/validation-report/find-reports-by-mcp-name.use-case';
import { FindReportsByProjectUseCase } from '@application/validation-report/find-reports-by-project.use-case';
import { FindReportsByStackUseCase } from '@application/validation-report/find-reports-by-stack.use-case';
import { FindReportsByUserUseCase } from '@application/validation-report/find-reports-by-user.use-case';
import { FindReportStatsUseCase } from '@application/validation-report/find-report-stats.use-case';
import { FindTopStacksUseCase } from '@application/validation-report/find-top-stacks.use-case';
import { FindTopUsersUseCase } from '@application/validation-report/find-top-users.use-case';
import { FindReportsGroupedByUserUseCase } from '@application/validation-report/find-reports-grouped-by-user.use-case';
import { FindUserMcpActivityUseCase } from '@application/validation-report/find-user-mcp-activity.use-case';
import { FindUserActivityChartUseCase } from '@application/validation-report/find-user-activity-chart.use-case';
import { VALIDATION_REPORT_REPOSITORY_TOKEN } from '@domain/validation-report/validation-report-repository.token';
import { ValidationReportMapper } from '@infrastructure/persistence/validation-report/validation-report.mapper';
import { ValidationReportRepository } from '@infrastructure/persistence/validation-report/validation-report.repository';
import { ValidationReportTypeOrmEntity } from '@infrastructure/persistence/validation-report/validation-report.typeorm-entity';
import { ValidationReportController } from '@presentation/controllers/validation-report.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ValidationReportTypeOrmEntity])],
  providers: [
    ValidationReportMapper,
    { provide: VALIDATION_REPORT_REPOSITORY_TOKEN, useClass: ValidationReportRepository },
    FindAllReportsUseCase,
    FindReportByIdUseCase,
    FindReportsByUserUseCase,
    FindReportsByProjectUseCase,
    FindReportsByMcpNameUseCase,
    FindReportsByStackUseCase,
    FindUserMcpActivityUseCase,
    FindUserActivityChartUseCase,
    FindReportsGroupedByUserUseCase,
    FindReportStatsUseCase,
    FindTopUsersUseCase,
    FindTopStacksUseCase,
  ],
  controllers: [ValidationReportController],
})
export class ValidationReportModule {}
