export function buildFindTopUsersQuery(conditions: string[] = [], limitPlaceholder = '$1'): string {
  const whereClause = conditions.length > 0 ? `\n  WHERE ${conditions.join(' AND ')}` : '';

  return `
  SELECT
    user_name         AS "userName",
    COUNT(*)::int     AS "reportCount",
    MAX(timestamp)    AS "lastReport"
  FROM validation_reports${whereClause}
  GROUP BY user_name
  ORDER BY "reportCount" DESC
  LIMIT ${limitPlaceholder}
`;
}
