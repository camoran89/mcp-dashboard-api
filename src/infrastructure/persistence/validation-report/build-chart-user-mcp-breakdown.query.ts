export function buildChartUserMcpBreakdownQuery(whereClauses: string[]): string {
  return `
    WITH filtered AS (
      SELECT user_name, mcp_name
      FROM validation_reports
      WHERE ${whereClauses.join(' AND ')}
    ),
    top_users AS (
      SELECT user_name
      FROM filtered
      GROUP BY user_name
      ORDER BY COUNT(*) DESC
      LIMIT 10
    )
    SELECT
      f.user_name AS "userName",
      f.mcp_name AS "mcpName",
      COUNT(*)::int AS "usageCount"
    FROM filtered f
    INNER JOIN top_users tu ON f.user_name = tu.user_name
    GROUP BY f.user_name, f.mcp_name
    ORDER BY
      SUM(COUNT(*)) OVER (PARTITION BY f.user_name) DESC,
      f.user_name,
      COUNT(*) DESC
  `;
}
