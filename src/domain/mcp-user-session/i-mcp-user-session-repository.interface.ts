import { McpUserSession } from './mcp-user-session.entity';

export interface IMcpUserSessionRepository {
  findAll(): Promise<McpUserSession[]>;
  findById(id: string): Promise<McpUserSession | null>;
  findByEmail(email: string): Promise<McpUserSession[]>;
  findActive(): Promise<McpUserSession[]>;
}
