export type ReportStats = {
  totalReports: number;
  uniqueUsers: number;
  uniqueProjects: number;
  uniqueStacks: number;
  earliestReport: Date | null;
  latestReport: Date | null;
};
