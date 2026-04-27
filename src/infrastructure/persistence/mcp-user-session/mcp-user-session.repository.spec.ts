import { McpUserSessionRepository } from './mcp-user-session.repository';
import { McpUserSessionMapper } from './mcp-user-session.mapper';
import { McpUserSessionTypeOrmEntity } from './mcp-user-session.typeorm-entity';
import { McpUserSession } from '@domain/mcp-user-session/mcp-user-session.entity';

describe('McpUserSessionRepository', () => {
  let repository: McpUserSessionRepository;
  let mockMapper: jest.Mocked<McpUserSessionMapper>;
  let mockOrm: { find: jest.Mock; findOne: jest.Mock };

  const buildEntity = (logout = 0): McpUserSessionTypeOrmEntity => {
    const e = new McpUserSessionTypeOrmEntity();
    e.id = 'uuid-1';
    e.email = 'user@satrack.com';
    e.displayName = 'User';
    e.token = 'tok';
    e.createdAt = new Date();
    e.logout = logout;
    return e;
  };

  beforeEach(() => {
    const domain = new McpUserSession();
    mockMapper = { toDomain: jest.fn().mockReturnValue(domain) } as unknown as jest.Mocked<McpUserSessionMapper>;
    mockOrm = {
      find: jest.fn().mockResolvedValue([]),
      findOne: jest.fn().mockResolvedValue(null),
    };
    repository = new McpUserSessionRepository(mockOrm as never, mockMapper);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  describe('findAll', () => {
    it('should return all mapped sessions', async () => {
      const entity = buildEntity();
      mockOrm.find.mockResolvedValue([entity]);

      const result = await repository.findAll();

      expect(result).toHaveLength(1);
      expect(mockMapper.toDomain).toHaveBeenCalledWith(entity);
    });
  });

  describe('findById', () => {
    it('should return session when found', async () => {
      const entity = buildEntity();
      mockOrm.findOne.mockResolvedValue(entity);

      const result = await repository.findById('uuid-1');

      expect(result).not.toBeNull();
    });

    it('should return null when not found', async () => {
      mockOrm.findOne.mockResolvedValue(null);

      const result = await repository.findById('missing');

      expect(result).toBeNull();
    });
  });

  describe('findByEmail', () => {
    it('should return sessions for given email', async () => {
      const entity = buildEntity();
      mockOrm.find.mockResolvedValue([entity]);

      const result = await repository.findByEmail('user@satrack.com');

      expect(mockOrm.find).toHaveBeenCalledWith(expect.objectContaining({ where: { email: 'user@satrack.com' } }));
      expect(result).toHaveLength(1);
    });
  });

  describe('findActive', () => {
    it('should filter by logout=0', async () => {
      const entity = buildEntity(0);
      mockOrm.find.mockResolvedValue([entity]);

      const result = await repository.findActive();

      expect(mockOrm.find).toHaveBeenCalledWith(expect.objectContaining({ where: { logout: 0 } }));
      expect(result).toHaveLength(1);
    });
  });
});
