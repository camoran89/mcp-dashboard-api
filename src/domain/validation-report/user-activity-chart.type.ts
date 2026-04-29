import { UserActivityChartEntry } from './user-activity-chart-entry.type';
import { UserMcpBreakdown } from './user-mcp-breakdown.type';

export type UserActivityChart = {
  topUsers: UserActivityChartEntry[];
  topMcps: UserActivityChartEntry[];
  userMcpBreakdown: UserMcpBreakdown[];
  totalUsers: number;
  totalMcps: number;
};
