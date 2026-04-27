import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IMcpUserSessionRepository } from '@domain/mcp-user-session/i-mcp-user-session-repository.interface';
import { LogoutStatus } from '@domain/mcp-user-session/logout-status.enum';
import { McpUserSession } from '@domain/mcp-user-session/mcp-user-session.entity';
import { McpUserSessionMapper } from './mcp-user-session.mapper';
import { McpUserSessionTypeOrmEntity } from './mcp-user-session.typeorm-entity';

@Injectable()
export class McpUserSessionRepository implements IMcpUserSessionRepository {
  constructor(
    @InjectRepository(McpUserSessionTypeOrmEntity)
    private readonly ormRepository: Repository<McpUserSessionTypeOrmEntity>,
    private readonly mapper: McpUserSessionMapper,
  ) {}

  async findAll(): Promise<McpUserSession[]> {
    const entities = await this.ormRepository.find({ order: { createdAt: 'DESC' } });
    return entities.map((e) => this.mapper.toDomain(e));
  }

  async findById(id: string): Promise<McpUserSession | null> {
    const entity = await this.ormRepository.findOne({ where: { id } });
    return entity ? this.mapper.toDomain(entity) : null;
  }

  async findByEmail(email: string): Promise<McpUserSession[]> {
    const entities = await this.ormRepository.find({
      where: { email },
      order: { createdAt: 'DESC' },
    });
    return entities.map((e) => this.mapper.toDomain(e));
  }

  async findActive(): Promise<McpUserSession[]> {
    const entities = await this.ormRepository.find({
      where: { logout: LogoutStatus.ACTIVE },
      order: { createdAt: 'DESC' },
    });
    return entities.map((e) => this.mapper.toDomain(e));
  }
}
