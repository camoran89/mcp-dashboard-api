import { Injectable, MessageEvent } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EMPTY, Observable, from, merge, timer } from 'rxjs';
import { catchError, distinctUntilChanged, exhaustMap, map } from 'rxjs/operators';
import { Repository } from 'typeorm';
import { McpSessionTypeOrmEntity } from '@infrastructure/persistence/mcp-session/mcp-session.typeorm-entity';
import { McpUserSessionTypeOrmEntity } from '@infrastructure/persistence/mcp-user-session/mcp-user-session.typeorm-entity';
import { ValidationReportTypeOrmEntity } from '@infrastructure/persistence/validation-report/validation-report.typeorm-entity';
import { isSameSnapshot } from './is-same-snapshot.function';
import { readSnapshot } from './read-snapshot.function';

@Injectable()
export class LiveUpdatesService {
  private static readonly POLL_INTERVAL_MS = 5000;
  private static readonly HEARTBEAT_INTERVAL_MS = 30000;

  constructor(
    @InjectRepository(ValidationReportTypeOrmEntity)
    private readonly validationReportRepository: Repository<ValidationReportTypeOrmEntity>,
    @InjectRepository(McpSessionTypeOrmEntity)
    private readonly sessionRepository: Repository<McpSessionTypeOrmEntity>,
    @InjectRepository(McpUserSessionTypeOrmEntity)
    private readonly userSessionRepository: Repository<McpUserSessionTypeOrmEntity>,
  ) {}

  stream(): Observable<MessageEvent> {
    const changes$ = timer(0, LiveUpdatesService.POLL_INTERVAL_MS).pipe(
      exhaustMap(() =>
        from(readSnapshot(this.validationReportRepository, this.sessionRepository, this.userSessionRepository)).pipe(
          catchError(() => EMPTY),
        ),
      ),
      distinctUntilChanged(isSameSnapshot),
      map((snapshot) => ({ type: 'database-change', data: snapshot } satisfies MessageEvent)),
    );

    const heartbeat$ = timer(
      LiveUpdatesService.HEARTBEAT_INTERVAL_MS,
      LiveUpdatesService.HEARTBEAT_INTERVAL_MS,
    ).pipe(
      map(() => ({
        type: 'heartbeat',
        data: { at: new Date().toISOString() },
      } satisfies MessageEvent)),
    );

    return merge(changes$, heartbeat$);
  }
}