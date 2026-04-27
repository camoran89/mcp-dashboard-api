export type ReportPayload = {
  analysis_type?: string;
  stack?: string;
  stack_version?: string;
  summary?: string;
  [key: string]: unknown;
};
