import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { EnvironmentConfigService } from './environment-config.service';

describe('EnvironmentConfigService', () => {
  let service: EnvironmentConfigService;
  let configService: jest.Mocked<ConfigService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EnvironmentConfigService,
        {
          provide: ConfigService,
          useValue: {
            get: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<EnvironmentConfigService>(EnvironmentConfigService);
    configService = module.get(ConfigService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getEnvironment', () => {
    it('should return the environment value', () => {
      configService.get.mockReturnValue('develop');
      expect(service.getEnvironment()).toBe('develop');
      expect(configService.get).toHaveBeenCalledWith('ENVIRONMENT');
    });

    it('should return empty string when ENVIRONMENT is not set', () => {
      configService.get.mockReturnValue(undefined);
      expect(service.getEnvironment()).toBe('');
    });
  });

  describe('getPostgresHost', () => {
    it('should return the postgres host value', () => {
      configService.get.mockReturnValue('localhost');
      expect(service.getPostgresHost()).toBe('localhost');
      expect(configService.get).toHaveBeenCalledWith('POSTGRES_HOST');
    });

    it('should return empty string when POSTGRES_HOST is not set', () => {
      configService.get.mockReturnValue(undefined);
      expect(service.getPostgresHost()).toBe('');
    });
  });

  describe('getPostgresPort', () => {
    it('should return the postgres port as a number', () => {
      configService.get.mockReturnValue('5432');
      expect(service.getPostgresPort()).toBe(5432);
      expect(configService.get).toHaveBeenCalledWith('POSTGRES_PORT');
    });

    it('should return 5432 when POSTGRES_PORT is not set', () => {
      configService.get.mockReturnValue(undefined);
      expect(service.getPostgresPort()).toBe(5432);
    });
  });

  describe('getPostgresUser', () => {
    it('should return the postgres user value', () => {
      configService.get.mockReturnValue('postgres');
      expect(service.getPostgresUser()).toBe('postgres');
      expect(configService.get).toHaveBeenCalledWith('POSTGRES_USER');
    });

    it('should return empty string when POSTGRES_USER is not set', () => {
      configService.get.mockReturnValue(undefined);
      expect(service.getPostgresUser()).toBe('');
    });
  });

  describe('getPostgresPassword', () => {
    it('should return the postgres password value', () => {
      configService.get.mockReturnValue('secret');
      expect(service.getPostgresPassword()).toBe('secret');
      expect(configService.get).toHaveBeenCalledWith('POSTGRES_PASSWORD');
    });

    it('should return empty string when POSTGRES_PASSWORD is not set', () => {
      configService.get.mockReturnValue(undefined);
      expect(service.getPostgresPassword()).toBe('');
    });
  });

  describe('getPostgresDb', () => {
    it('should return the postgres database name value', () => {
      configService.get.mockReturnValue('mcp_guidelines');
      expect(service.getPostgresDb()).toBe('mcp_guidelines');
      expect(configService.get).toHaveBeenCalledWith('POSTGRES_DB');
    });

    it('should return empty string when POSTGRES_DB is not set', () => {
      configService.get.mockReturnValue(undefined);
      expect(service.getPostgresDb()).toBe('');
    });
  });
});
