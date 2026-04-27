import { ApiPropertyOptional } from '@nestjs/swagger';

export class TopLimitQueryDto {
  @ApiPropertyOptional({ default: 10 })
  limit?: number;
}
