import { DatabaseOptionsFactory } from './database-options.factory';
import { EnvironmentConfigService } from '../environment/environment-config.service';
import { EnvironmentEnum } from '../environment/environment.enum';

describe('DatabaseOptionsFactory', () => {
  let factory: DatabaseOptionsFactory;
  let environmentConfigService: jest.Mocked<EnvironmentConfigService>;

  beforeEach(() => {
    environmentConfigService = {
      getPostgresHost: jest.fn().mockReturnValue('68.220.204.202'),
      getPostgresPort: jest.fn().mockReturnValue(5432),
      getPostgresUser: jest.fn().mockReturnValue('postgres'),
      getPostgresPassword: jest.fn().mockReturnValue('Gu1dl1n3S4$.'),
      getPostgresDb: jest.fn().mockReturnValue('mcp_guidelines'),
      getEnvironment: jest.fn().mockReturnValue(EnvironmentEnum.DEVELOP),
    } as unknown as jest.Mocked<EnvironmentConfigService>;

    factory = new DatabaseOptionsFactory(environmentConfigService);
  });

  it('should be defined', () => {
    expect(factory).toBeDefined();
  });

  describe('createTypeOrmOptions', () => {
    it('should return options with postgres type', () => {
      const options = factory.createTypeOrmOptions();
      expect(options.type).toBe('postgres');
    });

    it('should use config service values for host, port, username, password, database', () => {
      const options = factory.createTypeOrmOptions() as Record<string, unknown>;
      expect(options['host']).toBe('68.220.204.202');
      expect(options['port']).toBe(5432);
      expect(options['username']).toBe('postgres');
      expect(options['password']).toBe('Gu1dl1n3S4$.');
      expect(options['database']).toBe('mcp_guidelines');
    });

    it('should disable synchronize', () => {
      const options = factory.createTypeOrmOptions() as Record<string, unknown>;
      expect(options['synchronize']).toBe(false);
    });

    it('should enable logging in develop environment', () => {
      environmentConfigService.getEnvironment.mockReturnValue(
        EnvironmentEnum.DEVELOP,
      );
      const options = factory.createTypeOrmOptions() as Record<string, unknown>;
      expect(options['logging']).toBe(true);
    });

    it('should disable logging in prod environment', () => {
      environmentConfigService.getEnvironment.mockReturnValue(
        EnvironmentEnum.PROD,
      );
      const options = factory.createTypeOrmOptions() as Record<string, unknown>;
      expect(options['logging']).toBe(false);
    });

    it('should call all config service getters', () => {
      factory.createTypeOrmOptions();
      expect(environmentConfigService.getPostgresHost).toHaveBeenCalled();
      expect(environmentConfigService.getPostgresPort).toHaveBeenCalled();
      expect(environmentConfigService.getPostgresUser).toHaveBeenCalled();
      expect(environmentConfigService.getPostgresPassword).toHaveBeenCalled();
      expect(environmentConfigService.getPostgresDb).toHaveBeenCalled();
      expect(environmentConfigService.getEnvironment).toHaveBeenCalled();
    });
  });
});
