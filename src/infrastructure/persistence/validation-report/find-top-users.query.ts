export const FIND_TOP_USERS_QUERY = `
  SELECT
    user_name         AS "userName",
    COUNT(*)::int     AS "reportCount",
    MAX(timestamp)    AS "lastReport"
  FROM validation_reports
  GROUP BY user_name
  ORDER BY "reportCount" DESC
  LIMIT $1
`;
