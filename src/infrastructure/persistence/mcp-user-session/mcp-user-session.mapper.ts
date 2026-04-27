import { Injectable } from '@nestjs/common';
import { McpUserSession } from '@domain/mcp-user-session/mcp-user-session.entity';
import { McpUserSessionTypeOrmEntity } from './mcp-user-session.typeorm-entity';

@Injectable()
export class McpUserSessionMapper {
  toDomain(entity: McpUserSessionTypeOrmEntity): McpUserSession {
    const domain = new McpUserSession();
    domain.id = entity.id;
    domain.email = entity.email;
    domain.displayName = entity.displayName;
    domain.token = entity.token;
    domain.createdAt = entity.createdAt;
    domain.logout = entity.logout;
    return domain;
  }
}
