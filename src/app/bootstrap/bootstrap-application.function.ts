import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from '../app.module';

export async function bootstrapApplication(): Promise<void> {
  const app = await NestFactory.create(AppModule, {
    logger: ['error'],
  });
  app.setGlobalPrefix('api/v1', { exclude: ['health'] });
  app.enableCors();

  const config = new DocumentBuilder()
    .setTitle('MCP Dashboard API')
    .setDescription('API para el dashboard de MCP')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
