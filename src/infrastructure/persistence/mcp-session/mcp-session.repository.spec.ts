import { McpSessionRepository } from './mcp-session.repository';
import { McpSessionMapper } from './mcp-session.mapper';
import { McpSessionTypeOrmEntity } from './mcp-session.typeorm-entity';
import { McpSession } from '@domain/mcp-session/mcp-session.entity';

describe('McpSessionRepository', () => {
  let repository: McpSessionRepository;
  let mockMapper: jest.Mocked<McpSessionMapper>;
  let mockOrm: { find: jest.Mock; findOne: jest.Mock };

  const buildEntity = (): McpSessionTypeOrmEntity => {
    const e = new McpSessionTypeOrmEntity();
    e.email = 'user@satrack.com';
    e.displayName = 'User';
    e.createdAt = new Date('2024-01-01');
    e.updatedAt = new Date();
    return e;
  };

  beforeEach(() => {
    const domain = new McpSession();
    mockMapper = { toDomain: jest.fn().mockReturnValue(domain) } as unknown as jest.Mocked<McpSessionMapper>;
    mockOrm = {
      find: jest.fn().mockResolvedValue([]),
      findOne: jest.fn().mockResolvedValue(null),
    };
    repository = new McpSessionRepository(mockOrm as never, mockMapper);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  describe('findAll', () => {
    it('should return mapped sessions', async () => {
      const entity = buildEntity();
      mockOrm.find.mockResolvedValue([entity]);

      const result = await repository.findAll();

      expect(result).toHaveLength(1);
      expect(mockMapper.toDomain).toHaveBeenCalledWith(entity);
    });
  });

  describe('findByEmail', () => {
    it('should return session when found', async () => {
      const entity = buildEntity();
      mockOrm.findOne.mockResolvedValue(entity);

      const result = await repository.findByEmail('user@satrack.com');

      expect(result).not.toBeNull();
      expect(mockMapper.toDomain).toHaveBeenCalledWith(entity);
    });

    it('should return null when not found', async () => {
      mockOrm.findOne.mockResolvedValue(null);

      const result = await repository.findByEmail('missing@satrack.com');

      expect(result).toBeNull();
    });
  });

  describe('findActive', () => {
    it('should call find with MoreThan filter based on hours', async () => {
      const entity = buildEntity();
      mockOrm.find.mockResolvedValue([entity]);

      const result = await repository.findActive(12);

      expect(mockOrm.find).toHaveBeenCalledWith(expect.objectContaining({
        where: expect.objectContaining({ updatedAt: expect.anything() }),
      }));
      expect(result).toHaveLength(1);
    });
  });
});
