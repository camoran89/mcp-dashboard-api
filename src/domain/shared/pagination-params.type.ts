export type PaginationParams = {
  page: number;
  limit: number;
  user?: string;
  project?: string;
  mcpName?: string;
  stack?: string;
  startDate?: Date;
  endDate?: Date;
};
