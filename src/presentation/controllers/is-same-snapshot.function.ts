import { DatabaseSnapshot } from './database-snapshot.type';

export function isSameSnapshot(previous: DatabaseSnapshot, current: DatabaseSnapshot): boolean {
  return previous.reportsCount === current.reportsCount
    && previous.latestReportAt === current.latestReportAt
    && previous.sessionsCount === current.sessionsCount
    && previous.latestSessionAt === current.latestSessionAt
    && previous.userSessionsCount === current.userSessionsCount
    && previous.latestUserSessionAt === current.latestUserSessionAt;
}
