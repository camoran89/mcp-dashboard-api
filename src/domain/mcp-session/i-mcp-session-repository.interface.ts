import { McpSession } from './mcp-session.entity';

export interface IMcpSessionRepository {
  findAll(): Promise<McpSession[]>;
  findByEmail(email: string): Promise<McpSession | null>;
  findActive(withinHours: number): Promise<McpSession[]>;
}
