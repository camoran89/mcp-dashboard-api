import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { IEnvironmentConfig } from './i-environment-config.interface';

@Injectable()
export class EnvironmentConfigService implements IEnvironmentConfig {
  constructor(private readonly configService: ConfigService) {}

  getEnvironment(): string {
    return this.configService.get<string>('ENVIRONMENT') ?? '';
  }

  getPostgresHost(): string {
    return this.configService.get<string>('POSTGRES_HOST') ?? '';
  }

  getPostgresPort(): number {
    return parseInt(
      this.configService.get<string>('POSTGRES_PORT') ?? '5432',
      10,
    );
  }

  getPostgresUser(): string {
    return this.configService.get<string>('POSTGRES_USER') ?? '';
  }

  getPostgresPassword(): string {
    return this.configService.get<string>('POSTGRES_PASSWORD') ?? '';
  }

  getPostgresDb(): string {
    return this.configService.get<string>('POSTGRES_DB') ?? '';
  }
}
