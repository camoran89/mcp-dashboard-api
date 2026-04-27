import { readMaxDate } from './read-max-date.function';

describe('readMaxDate', () => {
  it('returns null when the query has no value', async () => {
    const getRawOne = jest.fn().mockResolvedValue({ value: null });
    const select = jest.fn().mockReturnValue({ getRawOne });
    const createQueryBuilder = jest.fn().mockReturnValue({ select });
    const repository = { createQueryBuilder } as never;

    await expect(readMaxDate(repository, 'report', 'timestamp')).resolves.toBeNull();
    expect(createQueryBuilder).toHaveBeenCalledWith('report');
    expect(select).toHaveBeenCalledWith('MAX(report.timestamp)', 'value');
  });

  it('returns the max date as an ISO string', async () => {
    const getRawOne = jest.fn().mockResolvedValue({ value: '2025-01-01T12:00:00.000Z' });
    const select = jest.fn().mockReturnValue({ getRawOne });
    const createQueryBuilder = jest.fn().mockReturnValue({ select });
    const repository = { createQueryBuilder } as never;

    await expect(readMaxDate(repository, 'session', 'updatedAt')).resolves.toBe(
      '2025-01-01T12:00:00.000Z',
    );
  });
});