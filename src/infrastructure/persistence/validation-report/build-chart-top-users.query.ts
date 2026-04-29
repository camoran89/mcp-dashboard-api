export function buildChartTopUsersQuery(whereClauses: string[], limitParam: string): string {
  return `
    SELECT
      user_name AS "name",
      COUNT(*)::int AS "usageCount"
    FROM validation_reports
    WHERE ${whereClauses.join(' AND ')}
    GROUP BY user_name
    ORDER BY "usageCount" DESC
    LIMIT ${limitParam}
  `;
}
