import { UserMcpBreakdownItem } from './user-mcp-breakdown-item.type';

export type UserMcpBreakdown = {
  userName: string;
  totalUsage: number;
  mcps: UserMcpBreakdownItem[];
};
