export type ReportStats = {
  totalReports: number;
  uniqueUsers: number;
  uniqueProjects: number;
  uniqueStacks: number;
  reportsLast30Days: number;
  earliestReport: Date | null;
  latestReport: Date | null;
};
