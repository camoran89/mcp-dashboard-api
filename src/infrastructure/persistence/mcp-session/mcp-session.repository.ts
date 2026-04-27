import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MoreThan, Repository } from 'typeorm';
import { IMcpSessionRepository } from '@domain/mcp-session/i-mcp-session-repository.interface';
import { McpSession } from '@domain/mcp-session/mcp-session.entity';
import { McpSessionMapper } from './mcp-session.mapper';
import { McpSessionTypeOrmEntity } from './mcp-session.typeorm-entity';

@Injectable()
export class McpSessionRepository implements IMcpSessionRepository {
  constructor(
    @InjectRepository(McpSessionTypeOrmEntity)
    private readonly ormRepository: Repository<McpSessionTypeOrmEntity>,
    private readonly mapper: McpSessionMapper,
  ) {}

  async findAll(): Promise<McpSession[]> {
    const entities = await this.ormRepository.find({ order: { updatedAt: 'DESC' } });
    return entities.map((e) => this.mapper.toDomain(e));
  }

  async findByEmail(email: string): Promise<McpSession | null> {
    const entity = await this.ormRepository.findOne({ where: { email } });
    return entity ? this.mapper.toDomain(entity) : null;
  }

  async findActive(withinHours: number): Promise<McpSession[]> {
    const since = new Date(Date.now() - withinHours * 60 * 60 * 1000);
    const entities = await this.ormRepository.find({
      where: { updatedAt: MoreThan(since) },
      order: { updatedAt: 'DESC' },
    });
    return entities.map((e) => this.mapper.toDomain(e));
  }
}
