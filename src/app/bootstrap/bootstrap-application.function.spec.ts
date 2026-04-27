import { NestFactory } from '@nestjs/core';
import { bootstrapApplication } from './bootstrap-application.function';

jest.mock('@nestjs/core', () => ({
  NestFactory: {
    create: jest.fn(),
  },
}));

jest.mock('@nestjs/swagger', () => ({
  ApiOperation: jest.fn().mockImplementation(() => () => undefined),
  ApiPropertyOptional: jest.fn().mockImplementation(() => () => undefined),
  ApiQuery: jest.fn().mockImplementation(() => () => undefined),
  ApiTags: jest.fn().mockImplementation(() => () => undefined),
  DocumentBuilder: jest.fn().mockImplementation(() => ({
    setTitle: jest.fn().mockReturnThis(),
    setDescription: jest.fn().mockReturnThis(),
    setVersion: jest.fn().mockReturnThis(),
    build: jest.fn().mockReturnValue({}),
  })),
  SwaggerModule: {
    createDocument: jest.fn().mockReturnValue({}),
    setup: jest.fn(),
  },
}));

describe('bootstrapApplication', () => {
  it('should create the application, set global prefix, enable cors and listen', async () => {
    const listen = jest.fn().mockResolvedValue(undefined);
    const setGlobalPrefix = jest.fn();
    const enableCors = jest.fn();

    jest.spyOn(NestFactory, 'create').mockResolvedValue({
      listen,
      setGlobalPrefix,
      enableCors,
    } as never);

    await bootstrapApplication();

    expect(NestFactory.create).toHaveBeenCalledTimes(1);
    expect(setGlobalPrefix).toHaveBeenCalledWith('api/v1');
    expect(enableCors).toHaveBeenCalledTimes(1);
    expect(listen).toHaveBeenCalledWith(expect.anything());
  });
});
