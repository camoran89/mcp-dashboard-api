import { DatabaseSnapshot } from './database-snapshot.type';
import { isSameSnapshot } from './is-same-snapshot.function';

describe('isSameSnapshot', () => {
  const baseSnapshot: DatabaseSnapshot = {
    reportsCount: 10,
    latestReportAt: '2025-01-01T00:00:00.000Z',
    sessionsCount: 20,
    latestSessionAt: '2025-01-02T00:00:00.000Z',
    userSessionsCount: 30,
    latestUserSessionAt: '2025-01-03T00:00:00.000Z',
  };

  it('returns true when all fields are equal', () => {
    expect(isSameSnapshot(baseSnapshot, { ...baseSnapshot })).toBe(true);
  });

  it('returns false when any field changes', () => {
    expect(
      isSameSnapshot(baseSnapshot, {
        ...baseSnapshot,
        latestSessionAt: '2025-01-04T00:00:00.000Z',
      }),
    ).toBe(false);
  });
});