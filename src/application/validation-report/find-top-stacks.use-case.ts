import { Inject, Injectable } from '@nestjs/common';
import { IValidationReportRepository } from '@domain/validation-report/i-validation-report-repository.interface';
import { VALIDATION_REPORT_REPOSITORY_TOKEN } from '@domain/validation-report/validation-report-repository.token';
import { TopStack } from '@domain/validation-report/top-stack.type';
import { IUseCase } from '@shared/domain/interfaces/i-use-case.interface';
import { FindTopStacksParams } from './find-top-stacks-params.type';

@Injectable()
export class FindTopStacksUseCase implements IUseCase<FindTopStacksParams, TopStack[]> {
  constructor(
    @Inject(VALIDATION_REPORT_REPOSITORY_TOKEN)
    private readonly repository: IValidationReportRepository,
  ) {}

  execute(params: FindTopStacksParams): Promise<TopStack[]> {
    return this.repository.findTopStacks(params.limit, params);
  }
}
