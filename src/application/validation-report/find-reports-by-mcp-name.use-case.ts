import { Inject, Injectable } from '@nestjs/common';
import { PaginatedResult } from '@domain/shared/paginated-result.type';
import { PaginationParams } from '@domain/shared/pagination-params.type';
import { IValidationReportRepository } from '@domain/validation-report/i-validation-report-repository.interface';
import { VALIDATION_REPORT_REPOSITORY_TOKEN } from '@domain/validation-report/validation-report-repository.token';
import { ValidationReport } from '@domain/validation-report/validation-report.entity';
import { IUseCase } from '@shared/domain/interfaces/i-use-case.interface';

export type FindReportsByMcpNameRequest = PaginationParams & { mcpName: string };

@Injectable()
export class FindReportsByMcpNameUseCase
  implements IUseCase<FindReportsByMcpNameRequest, PaginatedResult<ValidationReport>>
{
  constructor(
    @Inject(VALIDATION_REPORT_REPOSITORY_TOKEN)
    private readonly repository: IValidationReportRepository,
  ) {}

  execute(request: FindReportsByMcpNameRequest): Promise<PaginatedResult<ValidationReport>> {
    return this.repository.findByMcpName(request.mcpName, { page: request.page, limit: request.limit });
  }
}
