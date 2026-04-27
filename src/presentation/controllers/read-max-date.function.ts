import { Repository } from 'typeorm';

export async function readMaxDate<T extends object>(
  repository: Repository<T>,
  alias: string,
  column: string,
): Promise<string | null> {
  const result = await repository
    .createQueryBuilder(alias)
    .select(`MAX(${alias}.${column})`, 'value')
    .getRawOne<{ value: Date | string | null }>();

  if (!result?.value) {
    return null;
  }

  return new Date(result.value).toISOString();
}
