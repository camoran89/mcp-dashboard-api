export function buildChartTotalsQuery(whereClauses: string[]): string {
  return `
    SELECT
      COUNT(DISTINCT user_name)::int AS "totalUsers",
      COUNT(DISTINCT mcp_name)::int AS "totalMcps"
    FROM validation_reports
    WHERE ${whereClauses.join(' AND ')}
  `;
}
