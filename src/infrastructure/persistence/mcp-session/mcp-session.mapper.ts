import { Injectable } from '@nestjs/common';
import { McpSession } from '@domain/mcp-session/mcp-session.entity';
import { McpSessionTypeOrmEntity } from './mcp-session.typeorm-entity';

@Injectable()
export class McpSessionMapper {
  toDomain(entity: McpSessionTypeOrmEntity): McpSession {
    const domain = new McpSession();
    domain.email = entity.email;
    domain.displayName = entity.displayName;
    domain.createdAt = entity.createdAt;
    domain.updatedAt = entity.updatedAt;
    return domain;
  }
}
