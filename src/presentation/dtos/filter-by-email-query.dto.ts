import { ApiPropertyOptional } from '@nestjs/swagger';

export class FilterByEmailQueryDto {
  @ApiPropertyOptional()
  email?: string;
}
