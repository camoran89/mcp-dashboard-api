import { Repository } from 'typeorm';
import { ValidationReportTypeOrmEntity } from './validation-report.typeorm-entity';

export function createBaseQueryBuilder(
  ormRepository: Repository<ValidationReportTypeOrmEntity>,
) {
  return ormRepository
    .createQueryBuilder('vr')
    .select([
      'vr.id',
      'vr.timestamp',
      'vr.userName',
      'vr.mcpName',
      'vr.project',
      'vr.report',
    ]);
}