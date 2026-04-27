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
    const env = this.environmentConfigService.getEnvironment();
    return {
      type: 'postgres',
      host: this.environmentConfigService.getPostgresHost(),
      port: this.environmentConfigService.getPostgresPort(),
      username: this.environmentConfigService.getPostgresUser(),
      password: this.environmentConfigService.getPostgresPassword(),
      database: this.environmentConfigService.getPostgresDb(),
      autoLoadEntities: true,
      entities: [
        __dirname + '/../../**/*.entity{.ts,.js}',
        __dirname + '/../../**/*.typeorm-entity{.ts,.js}',
      ],
      synchronize: false,
      logging: env === EnvironmentEnum.DEVELOP,
    };
  }
}
