import { Repository } from 'typeorm';
import { McpSessionTypeOrmEntity } from '@infrastructure/persistence/mcp-session/mcp-session.typeorm-entity';
import { McpUserSessionTypeOrmEntity } from '@infrastructure/persistence/mcp-user-session/mcp-user-session.typeorm-entity';
import { ValidationReportTypeOrmEntity } from '@infrastructure/persistence/validation-report/validation-report.typeorm-entity';
import { DatabaseSnapshot } from './database-snapshot.type';
import { readMaxDate } from './read-max-date.function';

export async function readSnapshot(
  validationReportRepository: Repository<ValidationReportTypeOrmEntity>,
  sessionRepository: Repository<McpSessionTypeOrmEntity>,
  userSessionRepository: Repository<McpUserSessionTypeOrmEntity>,
): Promise<DatabaseSnapshot> {
  const [
    reportsCount,
    latestReportAt,
    sessionsCount,
    latestSessionAt,
    userSessionsCount,
    latestUserSessionAt,
  ] = await Promise.all([
    validationReportRepository.count(),
    readMaxDate(validationReportRepository, 'report', 'timestamp'),
    sessionRepository.count(),
    readMaxDate(sessionRepository, 'session', 'updatedAt'),
    userSessionRepository.count(),
    readMaxDate(userSessionRepository, 'userSession', 'createdAt'),
  ]);

  return {
    reportsCount,
    latestReportAt,
    sessionsCount,
    latestSessionAt,
    userSessionsCount,
    latestUserSessionAt,
  };
}
