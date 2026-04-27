import { NotFoundException } from '@nestjs/common';
import { McpSessionController } from './mcp-session.controller';
import { McpSession } from '@domain/mcp-session/mcp-session.entity';

describe('McpSessionController', () => {
  let controller: McpSessionController;

  const buildSession = (email = 'user@satrack.com'): McpSession => {
    const s = new McpSession();
    s.email = email;
    s.displayName = 'User';
    s.createdAt = new Date();
    s.updatedAt = new Date();
    return s;
  };

  const mockFindAll = { execute: jest.fn().mockResolvedValue([buildSession()]) };
  const mockFindByEmail = { execute: jest.fn() };
  const mockFindActive = { execute: jest.fn().mockResolvedValue([]) };

  beforeEach(() => {
    jest.clearAllMocks();
    controller = new McpSessionController(
      mockFindAll as never,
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

    it('should return session wrapped in array when email filter provided and found', async () => {
      const session = buildSession();
      mockFindByEmail.execute.mockResolvedValue(session);

      const result = await controller.getAll({ email: 'user@satrack.com' });

      expect(result).toEqual([session]);
    });

    it('should return empty array when email filter provided and not found', async () => {
      mockFindByEmail.execute.mockResolvedValue(null);

      const result = await controller.getAll({ email: 'missing@satrack.com' });

      expect(result).toEqual([]);
    });
  });

  describe('getActive', () => {
    it('should call findActive with default 12 hours', async () => {
      await controller.getActive(undefined);
      expect(mockFindActive.execute).toHaveBeenCalledWith(12);
    });

    it('should call findActive with provided hours', async () => {
      await controller.getActive('24');
      expect(mockFindActive.execute).toHaveBeenCalledWith(24);
    });
  });

  describe('getByEmail', () => {
    it('should return session when found', async () => {
      const session = buildSession();
      mockFindByEmail.execute.mockResolvedValue(session);

      const result = await controller.getByEmail('user@satrack.com');

      expect(result).toBe(session);
    });

    it('should throw NotFoundException when session not found', async () => {
      mockFindByEmail.execute.mockResolvedValue(null);

      await expect(controller.getByEmail('missing@satrack.com')).rejects.toThrow(NotFoundException);
    });
  });
});
