import { NotFoundException } from '@nestjs/common';
import { McpUserSessionController } from './mcp-user-session.controller';
import { McpUserSession } from '@domain/mcp-user-session/mcp-user-session.entity';

describe('McpUserSessionController', () => {
  let controller: McpUserSessionController;

  const buildSession = (id = 'uuid-1'): McpUserSession => {
    const s = new McpUserSession();
    s.id = id;
    s.email = 'user@satrack.com';
    s.displayName = 'User';
    s.token = 'tok';
    s.createdAt = new Date();
    s.logout = 0;
    return s;
  };

  const mockFindAll = { execute: jest.fn().mockResolvedValue([buildSession()]) };
  const mockFindById = { execute: jest.fn() };
  const mockFindByEmail = { execute: jest.fn().mockResolvedValue([buildSession()]) };
  const mockFindActive = { execute: jest.fn().mockResolvedValue([]) };

  beforeEach(() => {
    jest.clearAllMocks();
    controller = new McpUserSessionController(
      mockFindAll as never,
      mockFindById as never,
      mockFindByEmail as never,
      mockFindActive as never,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getAll', () => {
    it('should return all sessions when no email filter', async () => {
      const result = await controller.getAll({});
      expect(mockFindAll.execute).toHaveBeenCalledTimes(1);
      expect(result).toHaveLength(1);
    });

    it('should call findByEmail when email filter is provided', async () => {
      const result = await controller.getAll({ email: 'user@satrack.com' });
      expect(mockFindByEmail.execute).toHaveBeenCalledWith('user@satrack.com');
      expect(result).toHaveLength(1);
    });
  });

  describe('getActive', () => {
    it('should return active sessions', async () => {
      await controller.getActive();
      expect(mockFindActive.execute).toHaveBeenCalledTimes(1);
    });
  });

  describe('getById', () => {
    it('should return session when found', async () => {
      const session = buildSession('uuid-x');
      mockFindById.execute.mockResolvedValue(session);

      const result = await controller.getById('uuid-x');

      expect(result).toBe(session);
    });

    it('should throw NotFoundException when not found', async () => {
      mockFindById.execute.mockResolvedValue(null);

      await expect(controller.getById('missing')).rejects.toThrow(NotFoundException);
    });
  });
});
