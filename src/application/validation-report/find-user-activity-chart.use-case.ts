import { Inject, Injectable } from '@nestjs/common';
import { UserActivityChart } from '@domain/validation-report/user-activity-chart.type';
import { UserActivityChartParams } from '@domain/validation-report/user-activity-chart-params.type';
import { IValidationReportRepository } from '@domain/validation-report/i-validation-report-repository.interface';
import { VALIDATION_REPORT_REPOSITORY_TOKEN } from '@domain/validation-report/validation-report-repository.token';

@Injectable()
export class FindUserActivityChartUseCase {
  constructor(
    @Inject(VALIDATION_REPORT_REPOSITORY_TOKEN)
    private readonly repository: IValidationReportRepository,
  ) {}

  execute(params: UserActivityChartParams): Promise<UserActivityChart> {
    return this.repository.findUserActivityChart(params);
  }
}
