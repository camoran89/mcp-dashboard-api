import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { McpSessionTypeOrmEntity } from '@infrastructure/persistence/mcp-session/mcp-session.typeorm-entity';
import { McpUserSessionTypeOrmEntity } from '@infrastructure/persistence/mcp-user-session/mcp-user-session.typeorm-entity';
import { ValidationReportTypeOrmEntity } from '@infrastructure/persistence/validation-report/validation-report.typeorm-entity';
import { LiveUpdatesController } from '@presentation/controllers/live-updates.controller';
import { LiveUpdatesService } from '@presentation/controllers/live-updates.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ValidationReportTypeOrmEntity,
      McpSessionTypeOrmEntity,
      McpUserSessionTypeOrmEntity,
    ]),
  ],
  providers: [LiveUpdatesService],
  controllers: [LiveUpdatesController],
})
export class LiveUpdatesModule {}