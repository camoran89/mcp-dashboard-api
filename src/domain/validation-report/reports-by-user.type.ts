import { ValidationReport } from './validation-report.entity';

export type ReportsByUser = {
  userName: string;
  reportCount: number;
  reports: ValidationReport[];
};
