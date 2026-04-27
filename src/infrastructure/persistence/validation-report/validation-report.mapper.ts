import { Injectable } from '@nestjs/common';
import { ValidationReport } from '@domain/validation-report/validation-report.entity';
import { ValidationReportTypeOrmEntity } from './validation-report.typeorm-entity';

@Injectable()
export class ValidationReportMapper {
  toDomain(entity: ValidationReportTypeOrmEntity): ValidationReport {
    const domain = new ValidationReport();
    domain.id = entity.id;
    domain.timestamp = entity.timestamp;
    domain.userName = entity.userName;
    domain.mcpName = entity.mcpName;
    domain.project = entity.project;
    domain.report = entity.report;
    domain.createdAt = entity.createdAt ?? null;
    return domain;
  }
}
