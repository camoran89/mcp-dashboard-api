export type UserMcpActivity = {
  userName: string;
  mcpName: string;
  usageCount: number;
  projectCount: number;
  projects: string[];
  firstUsed: Date;
  lastUsed: Date;
};