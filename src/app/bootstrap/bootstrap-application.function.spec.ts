import { NestFactory } from '@nestjs/core';
import { bootstrapApplication } from './bootstrap-application.function';

jest.mock('@nestjs/core', () => ({
  NestFactory: {
    create: jest.fn(),
  },
}));

describe('bootstrapApplication', () => {
  it('should create and listen the application', async () => {
    const listen = jest.fn().mockResolvedValue(undefined);
    const create = jest
      .spyOn(NestFactory, 'create')
      .mockResolvedValue({ listen } as never);

    await bootstrapApplication();

    expect(create).toHaveBeenCalledTimes(1);
    expect(listen).toHaveBeenCalledWith(3000);
  });
});
