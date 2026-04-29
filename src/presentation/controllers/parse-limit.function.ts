import { BadRequestException } from '@nestjs/common';

export function parseLimit(value: string | number | undefined, name: string): number | undefined {
  if (value === undefined || value === '') {
    return undefined;
  }
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    throw new BadRequestException(`${name} must be a positive number`);
  }
  return Math.floor(parsed);
}
