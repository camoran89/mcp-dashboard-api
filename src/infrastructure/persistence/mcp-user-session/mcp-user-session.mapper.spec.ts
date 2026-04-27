import { McpUserSessionMapper } from './mcp-user-session.mapper';
import { McpUserSessionTypeOrmEntity } from './mcp-user-session.typeorm-entity';
import { McpUserSession } from '@domain/mcp-user-session/mcp-user-session.entity';

describe('McpUserSessionMapper', () => {
  let mapper: McpUserSessionMapper;

  beforeEach(() => {
    mapper = new McpUserSessionMapper();
  });

  it('should be defined', () => {
    expect(mapper).toBeDefined();
  });

  describe('toDomain', () => {
    it('should map all fields from entity to domain object', () => {
      const entity = new McpUserSessionTypeOrmEntity();
      entity.id = 'uuid-1';
      entity.email = 'user@satrack.com';
      entity.displayName = 'User Name';
      entity.token = 'jwt-token';
      entity.createdAt = new Date('2024-06-01');
      entity.logout = 0;

      const domain = mapper.toDomain(entity);

      expect(domain).toBeInstanceOf(McpUserSession);
      expect(domain.id).toBe(entity.id);
      expect(domain.email).toBe(entity.email);
      expect(domain.displayName).toBe(entity.displayName);
      expect(domain.token).toBe(entity.token);
      expect(domain.createdAt).toBe(entity.createdAt);
      expect(domain.logout).toBe(entity.logout);
    });

    it('should map logout=1 correctly', () => {
      const entity = new McpUserSessionTypeOrmEntity();
      entity.id = 'uuid-2';
      entity.email = 'other@satrack.com';
      entity.displayName = 'Other';
      entity.token = 'tok';
      entity.createdAt = new Date();
      entity.logout = 1;

      const domain = mapper.toDomain(entity);

      expect(domain.logout).toBe(1);
    });
  });
});
