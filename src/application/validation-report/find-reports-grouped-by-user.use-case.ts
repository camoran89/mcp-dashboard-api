import { Inject, Injectable } from '@nestjs/common';
import { PaginatedResult } from '@domain/shared/paginated-result.type';
import { PaginationParams } from '@domain/shared/pagination-params.type';
import { IValidationReportRepository } from '@domain/validation-report/i-validation-report-repository.interface';
import { ReportsByUser } from '@domain/validation-report/reports-by-user.type';
import { VALIDATION_REPORT_REPOSITORY_TOKEN } from '@domain/validation-report/validation-report-repository.token';
import { IUseCase } from '@shared/domain/interfaces/i-use-case.interface';

@Injectable()
export class FindReportsGroupedByUserUseCase
  implements IUseCase<PaginationParams, PaginatedResult<ReportsByUser>>
{
  constructor(
    @Inject(VALIDATION_REPORT_REPOSITORY_TOKEN)
    private readonly repository: IValidationReportRepository,
  ) {}

  execute(params: PaginationParams): Promise<PaginatedResult<ReportsByUser>> {
    return this.repository.findGroupedByUser(params);
  }
}
