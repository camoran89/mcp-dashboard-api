import { PaginationParams } from '@domain/shared/pagination-params.type';

export type FindTopStacksParams = {
  limit: number;
} & Partial<Pick<PaginationParams, 'startDate' | 'endDate'>>;