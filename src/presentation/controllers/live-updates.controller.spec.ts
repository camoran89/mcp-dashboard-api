import { of } from 'rxjs';
import { LiveUpdatesController } from './live-updates.controller';

describe('LiveUpdatesController', () => {
  it('delegates the stream to LiveUpdatesService', (done) => {
    const stream = of({ type: 'database-change', data: { reportsCount: 1 } });
    const service = { stream: jest.fn().mockReturnValue(stream) };
    const controller = new LiveUpdatesController(service as never);

    controller.stream().subscribe((event) => {
      expect(service.stream).toHaveBeenCalledTimes(1);
      expect(event).toEqual({ type: 'database-change', data: { reportsCount: 1 } });
      done();
    });
  });
});