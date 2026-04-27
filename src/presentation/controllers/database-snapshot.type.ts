export type DatabaseSnapshot = {
  reportsCount: number;
  latestReportAt: string | null;
  sessionsCount: number;
  latestSessionAt: string | null;
  userSessionsCount: number;
  latestUserSessionAt: string | null;
};
