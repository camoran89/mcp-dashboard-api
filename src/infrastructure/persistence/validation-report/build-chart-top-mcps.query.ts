export function buildChartTopMcpsQuery(whereClauses: string[], limitParam: string): string {
  return `
    SELECT
      mcp_name AS "name",
      COUNT(*)::int AS "usageCount"
    FROM validation_reports
    WHERE ${whereClauses.join(' AND ')}
    GROUP BY mcp_name
    ORDER BY "usageCount" DESC
    LIMIT ${limitParam}
  `;
}
