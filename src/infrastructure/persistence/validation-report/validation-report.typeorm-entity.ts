import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ReportPayload } from '@domain/validation-report/report-payload.type';

@Entity({ name: 'validation_reports' })
export class ValidationReportTypeOrmEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'timestamp', type: 'timestamptz' })
  timestamp!: Date;

  @Column({ name: 'user_name', type: 'varchar', length: 255 })
  userName!: string;

  @Column({ name: 'mcp_name', type: 'varchar', length: 100 })
  mcpName!: string;

  @Column({ name: 'project', type: 'varchar', length: 255 })
  project!: string;

  @Column({ name: 'report', type: 'jsonb' })
  report!: ReportPayload;

  @Column({
    name: 'created_at',
    type: 'timestamptz',
    nullable: true,
    select: false,
    insert: false,
    update: false,
  })
  createdAt?: Date | null;
}
