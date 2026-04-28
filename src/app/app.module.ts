import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from '../config/database/database.module';
import { ValidationReportModule } from '../infrastructure/modules/validation-report.module';
import { McpSessionModule } from '../infrastructure/modules/mcp-session.module';
import { McpUserSessionModule } from '../infrastructure/modules/mcp-user-session.module';
import { LiveUpdatesModule } from '../infrastructure/modules/live-updates.module';
import { HealthController } from '../presentation/controllers/health.controller';

@Module({
  controllers: [HealthController],
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: `.env.${process.env.ENVIRONMENT ?? 'develop'}`,
    }),
    DatabaseModule,
    ValidationReportModule,
    McpSessionModule,
    McpUserSessionModule,
    LiveUpdatesModule,
  ],
})
export class AppModule {}
