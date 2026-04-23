import { Injectable } from '@nestjs/common';
import { TypeOrmModuleOptions, TypeOrmOptionsFactory } from '@nestjs/typeorm';
import { EnvironmentConfigService } from '../environment/environment-config.service';
import { EnvironmentEnum } from '../environment/environment.enum';

@Injectable()
export class DatabaseOptionsFactory implements TypeOrmOptionsFactory {
  constructor(
    private readonly environmentConfigService: EnvironmentConfigService,
  ) {}

  createTypeOrmOptions(): TypeOrmModuleOptions {
    return {
      type: 'postgres',
      host: this.environmentConfigService.getPostgresHost(),
      port: this.environmentConfigService.getPostgresPort(),
      username: this.environmentConfigService.getPostgresUser(),
      password: this.environmentConfigService.getPostgresPassword(),
      database: this.environmentConfigService.getPostgresDb(),
      entities: [__dirname + '/../../**/*.entity{.ts,.js}'],
      synchronize: false,
      logging:
        this.environmentConfigService.getEnvironment() ===
        EnvironmentEnum.DEVELOP,
    };
  }
}
