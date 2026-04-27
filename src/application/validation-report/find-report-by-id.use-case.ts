import { Inject, Injectable } from '@nestjs/common';
import { IValidationReportRepository } from '@domain/validation-report/i-validation-report-repository.interface';
import { VALIDATION_REPORT_REPOSITORY_TOKEN } from '@domain/validation-report/validation-report-repository.token';
import { ValidationReport } from '@domain/validation-report/validation-report.entity';
import { IUseCase } from '@shared/domain/interfaces/i-use-case.interface';

@Injectable()
export class FindReportByIdUseCase implements IUseCase<string, ValidationReport | null> {
  constructor(
    @Inject(VALIDATION_REPORT_REPOSITORY_TOKEN)
    private readonly repository: IValidationReportRepository,
  ) {}

  execute(id: string): Promise<ValidationReport | null> {
    return this.repository.findById(id);
  }
}
