import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EnvironmentModule } from '../environment/environment.module';
import { DatabaseOptionsFactory } from './database-options.factory';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [EnvironmentModule],
      useClass: DatabaseOptionsFactory,
    }),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
