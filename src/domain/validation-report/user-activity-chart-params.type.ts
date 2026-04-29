import { PaginationParams } from '@domain/shared/pagination-params.type';

export type UserActivityChartParams = Omit<PaginationParams, 'page' | 'limit'> & {
  topUsersLimit?: number;
  topMcpsLimit?: number;
};
