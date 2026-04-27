import { ReportPayload } from './report-payload.type';

export class ValidationReport {
  id!: string;
  timestamp!: Date;
  userName!: string;
  mcpName!: string;
  project!: string;
  report!: ReportPayload;
  createdAt!: Date | null;
}
