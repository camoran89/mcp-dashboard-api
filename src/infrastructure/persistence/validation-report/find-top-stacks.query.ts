export function buildFindTopStacksQuery(conditions: string[] = [], limitPlaceholder = '$1'): string {
  const filters = ['mcp_name IS NOT NULL', ...conditions];

  return `
  SELECT
    mcp_name       AS "mcpName",
    COUNT(*)::int  AS "usageCount",
    MAX(timestamp) AS "lastUsed"
  FROM validation_reports
  WHERE ${filters.join(' AND ')}
  GROUP BY mcp_name
  ORDER BY "usageCount" DESC
  LIMIT ${limitPlaceholder}
`;
}
