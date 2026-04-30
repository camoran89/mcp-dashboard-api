import { PaginationParams } from '@domain/shared/pagination-params.type';

export type FindTopUsersParams = {
  limit: number;
} & Partial<Pick<PaginationParams, 'startDate' | 'endDate'>>;