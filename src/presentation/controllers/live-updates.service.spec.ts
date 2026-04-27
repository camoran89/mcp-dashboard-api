import { firstValueFrom, take, toArray } from 'rxjs';
import { LiveUpdatesService } from './live-updates.service';

describe('LiveUpdatesService', () => {
  const reportRepository = {
    count: jest.fn(),
    createQueryBuilder: jest.fn(),
  };
  const sessionRepository = {
    count: jest.fn(),
    createQueryBuilder: jest.fn(),
  };
  const userSessionRepository = {
    count: jest.fn(),
    createQueryBuilder: jest.fn(),
  };

  const mockDateQuery = (repository: { createQueryBuilder: jest.Mock }, value: string | null) => {
    repository.createQueryBuilder.mockReturnValue({
      select: jest.fn().mockReturnThis(),
      getRawOne: jest.fn().mockResolvedValue({ value }),
    });
  };

  beforeEach(() => {
    jest.useFakeTimers();
    jest.clearAllMocks();
    reportRepository.count.mockResolvedValue(5);
    sessionRepository.count.mockResolvedValue(2);
    userSessionRepository.count.mockResolvedValue(3);
    mockDateQuery(reportRepository, '2026-04-27T10:00:00.000Z');
    mockDateQuery(sessionRepository, '2026-04-27T10:05:00.000Z');
    mockDateQuery(userSessionRepository, '2026-04-27T10:10:00.000Z');
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('emits the initial database snapshot as a change event', async () => {
    const service = new LiveUpdatesService(
      reportRepository as never,
      sessionRepository as never,
      userSessionRepository as never,
    );

    const eventPromise = firstValueFrom(service.stream());
    jest.advanceTimersByTime(0);

    await expect(eventPromise).resolves.toEqual({
      type: 'database-change',
      data: {
        reportsCount: 5,
        latestReportAt: '2026-04-27T10:00:00.000Z',
        sessionsCount: 2,
        latestSessionAt: '2026-04-27T10:05:00.000Z',
        userSessionsCount: 3,
        latestUserSessionAt: '2026-04-27T10:10:00.000Z',
      },
    });
  });

  it('does not emit duplicate database snapshots on consecutive polls', async () => {
    const service = new LiveUpdatesService(
      reportRepository as never,
      sessionRepository as never,
      userSessionRepository as never,
    );

    const eventsPromise = firstValueFrom(service.stream().pipe(take(1), toArray()));
    jest.advanceTimersByTime(10000);

    await expect(eventsPromise).resolves.toHaveLength(1);
  });
});