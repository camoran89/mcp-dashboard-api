export const FIND_STATS_QUERY = `
  SELECT
    COUNT(*)::int                                                                   AS "totalReports",
    COUNT(DISTINCT user_name)::int                                                  AS "uniqueUsers",
    COUNT(DISTINCT project)::int                                                    AS "uniqueProjects",
    COUNT(DISTINCT report->>'stack')::int                                           AS "uniqueStacks",
    COUNT(*) FILTER (WHERE timestamp >= NOW() - INTERVAL '30 days')::int           AS "reportsLast30Days",
    MIN(timestamp)                                                                  AS "earliestReport",
    MAX(timestamp)                                                                  AS "latestReport"
  FROM validation_reports
`;
