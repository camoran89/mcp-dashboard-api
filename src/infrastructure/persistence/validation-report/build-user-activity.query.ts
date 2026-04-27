export function buildUserActivityQuery(whereClauses: string[], offsetParam: string, limitParam: string): string {
  return `
    SELECT
      grouped."userName",
      grouped."mcpName",
      grouped."usageCount",
      grouped."projectCount",
      grouped."projects",
      grouped."firstUsed",
      grouped."lastUsed",
      COUNT(*) OVER()::int AS "totalCount"
    FROM (
      SELECT
        user_name AS "userName",
        mcp_name AS "mcpName",
        COUNT(*)::int AS "usageCount",
        COUNT(DISTINCT project)::int AS "projectCount",
        ARRAY_AGG(DISTINCT project ORDER BY project) AS "projects",
        MIN(timestamp) AS "firstUsed",
        MAX(timestamp) AS "lastUsed"
      FROM validation_reports
      WHERE ${whereClauses.join(' AND ')}
      GROUP BY user_name, mcp_name
    ) grouped
    ORDER BY grouped."usageCount" DESC, grouped."lastUsed" DESC, grouped."userName" ASC, grouped."mcpName" ASC
    OFFSET ${offsetParam}
    LIMIT ${limitParam}
  `;
}
