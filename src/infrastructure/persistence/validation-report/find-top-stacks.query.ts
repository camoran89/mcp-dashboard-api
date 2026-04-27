export const FIND_TOP_STACKS_QUERY = `
  SELECT
    report->>'stack'  AS "stack",
    COUNT(*)::int     AS "usageCount",
    MAX(timestamp)    AS "lastUsed"
  FROM validation_reports
  WHERE report->>'stack' IS NOT NULL
  GROUP BY report->>'stack'
  ORDER BY "usageCount" DESC
  LIMIT $1
`;
