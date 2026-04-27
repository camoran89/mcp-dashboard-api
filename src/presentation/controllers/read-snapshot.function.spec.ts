import { readSnapshot } from './read-snapshot.function';
import { readMaxDate } from './read-max-date.function';

jest.mock('./read-max-date.function', () => ({
  readMaxDate: jest.fn(),
}));

describe('readSnapshot', () => {
  it('reads repository counts and max dates into a snapshot', async () => {
    const validationReportRepository = {
      count: jest.fn().mockResolvedValue(5),
    };
    const sessionRepository = {
      count: jest.fn().mockResolvedValue(8),
    };
    const userSessionRepository = {
      count: jest.fn().mockResolvedValue(13),
    };

    const readMaxDateMock = jest.mocked(readMaxDate);
    readMaxDateMock
      .mockResolvedValueOnce('2025-01-01T00:00:00.000Z')
      .mockResolvedValueOnce('2025-01-02T00:00:00.000Z')
      .mockResolvedValueOnce('2025-01-03T00:00:00.000Z');

    await expect(
      readSnapshot(
        validationReportRepository as never,
        sessionRepository as never,
        userSessionRepository as never,
      ),
    ).resolves.toEqual({
      reportsCount: 5,
      latestReportAt: '2025-01-01T00:00:00.000Z',
      sessionsCount: 8,
      latestSessionAt: '2025-01-02T00:00:00.000Z',
      userSessionsCount: 13,
      latestUserSessionAt: '2025-01-03T00:00:00.000Z',
    });

    expect(validationReportRepository.count).toHaveBeenCalledTimes(1);
    expect(sessionRepository.count).toHaveBeenCalledTimes(1);
    expect(userSessionRepository.count).toHaveBeenCalledTimes(1);
    expect(readMaxDateMock).toHaveBeenNthCalledWith(1, validationReportRepository, 'report', 'timestamp');
    expect(readMaxDateMock).toHaveBeenNthCalledWith(2, sessionRepository, 'session', 'updatedAt');
    expect(readMaxDateMock).toHaveBeenNthCalledWith(3, userSessionRepository, 'userSession', 'createdAt');
  });
});