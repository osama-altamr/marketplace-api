import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { databaseConfig } from './shared/config/database.config';
import { IdentityModule } from './contexts/identity/identity.module';
import { CatalogModule } from './contexts/catalog/catalog.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot(databaseConfig()),
    IdentityModule,
    CatalogModule,
  ],
})
export class AppModule {}
