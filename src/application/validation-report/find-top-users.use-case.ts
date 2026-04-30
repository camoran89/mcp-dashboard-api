import { Inject, Injectable } from '@nestjs/common';
import { IValidationReportRepository } from '@domain/validation-report/i-validation-report-repository.interface';
import { VALIDATION_REPORT_REPOSITORY_TOKEN } from '@domain/validation-report/validation-report-repository.token';
import { TopUser } from '@domain/validation-report/top-user.type';
import { IUseCase } from '@shared/domain/interfaces/i-use-case.interface';
import { FindTopUsersParams } from './find-top-users-params.type';

@Injectable()
export class FindTopUsersUseCase implements IUseCase<FindTopUsersParams, TopUser[]> {
  constructor(
    @Inject(VALIDATION_REPORT_REPOSITORY_TOKEN)
    private readonly repository: IValidationReportRepository,
  ) {}

  execute(params: FindTopUsersParams): Promise<TopUser[]> {
    return this.repository.findTopUsers(params.limit, params);
  }
}
