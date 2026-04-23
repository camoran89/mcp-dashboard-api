import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';

export async function bootstrapApplication(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  await app.listen(3000);
}
