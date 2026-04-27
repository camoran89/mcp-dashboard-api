import { McpSessionMapper } from './mcp-session.mapper';
import { McpSessionTypeOrmEntity } from './mcp-session.typeorm-entity';
import { McpSession } from '@domain/mcp-session/mcp-session.entity';

describe('McpSessionMapper', () => {
  let mapper: McpSessionMapper;

  beforeEach(() => {
    mapper = new McpSessionMapper();
  });

  it('should be defined', () => {
    expect(mapper).toBeDefined();
  });

  describe('toDomain', () => {
    it('should map all fields from entity to domain object', () => {
      const entity = new McpSessionTypeOrmEntity();
      entity.email = 'user@satrack.com';
      entity.displayName = 'User Name';
      entity.createdAt = new Date('2024-01-01');
      entity.updatedAt = new Date('2024-06-01');

      const domain = mapper.toDomain(entity);

      expect(domain).toBeInstanceOf(McpSession);
      expect(domain.email).toBe(entity.email);
      expect(domain.displayName).toBe(entity.displayName);
      expect(domain.createdAt).toBe(entity.createdAt);
      expect(domain.updatedAt).toBe(entity.updatedAt);
    });
  });
});
