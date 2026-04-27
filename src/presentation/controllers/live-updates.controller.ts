import { Controller, MessageEvent, Sse } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Observable } from 'rxjs';
import { LiveUpdatesService } from './live-updates.service';

@ApiTags('Live Updates')
@Controller('live-updates')
export class LiveUpdatesController {
  constructor(private readonly liveUpdatesService: LiveUpdatesService) {}

  @Sse('stream')
  @ApiOperation({ summary: 'Stream near-real-time database changes through server-sent events' })
  stream(): Observable<MessageEvent> {
    return this.liveUpdatesService.stream();
  }
}