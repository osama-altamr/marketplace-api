import { DataSource } from 'typeorm';
import { databaseConfig } from '../config/database.config';

const config = databaseConfig();

export default new DataSource({
  type: config.type,
  host: config.host,
  port: config.port,
  username: config.username,
  password: config.password,
  database: config.database,
  logging: config.logging,
  migrations: [__dirname + '/migrations/*.js'],
  entities: [__dirname + '/../../contexts/**/infrastructure/persistence/entities/*.orm-entity.js'],
});
