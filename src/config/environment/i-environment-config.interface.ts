export interface IEnvironmentConfig {
  getEnvironment(): string;
  getPostgresHost(): string;
  getPostgresPort(): number;
  getPostgresUser(): string;
  getPostgresPassword(): string;
  getPostgresDb(): string;
}
