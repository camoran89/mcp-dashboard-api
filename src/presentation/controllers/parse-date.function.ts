import { BadRequestException } from '@nestjs/common';

export function parseDate(value: string | undefined, fieldName: string): Date | undefined {
  if (!value) {
    return undefined;
  }

  const parsedDate = new Date(value);
  if (Number.isNaN(parsedDate.getTime())) {
    throw new BadRequestException(`${fieldName} must be a valid date`);
  }

  return parsedDate;
}