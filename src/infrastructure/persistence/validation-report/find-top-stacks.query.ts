export const FIND_TOP_STACKS_QUERY = `
  SELECT
    mcp_name       AS "mcpName",
    COUNT(*)::int  AS "usageCount",
    MAX(timestamp) AS "lastUsed"
  FROM validation_reports
  WHERE mcp_name IS NOT NULL
  GROUP BY mcp_name
  ORDER BY "usageCount" DESC
  LIMIT $1
`;
