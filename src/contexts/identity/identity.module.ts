import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './infrastructure/controllers/auth.controller';
import { JwtStrategy } from '../../shared/auth/jwt.strategy';
import { RegisterHandler } from './application/handlers/register.handler';
import { LoginHandler } from './application/handlers/login.handler';
import { GetProfileHandler } from './application/query-handlers/get-profile.handler';
import { UserRepositoryImpl } from './infrastructure/persistence/repositories/user.repository.impl';
import { UserOrmEntity } from './infrastructure/persistence/entities/user.orm-entity';
import { AuthJwtService } from './infrastructure/auth/jwt.service';
import { BcryptService } from './infrastructure/auth/bcrypt.service';
import { AuthDomainService } from './domain/services/auth.domain.service';
import { jwtConfig } from '../../shared/config/jwt.config';
import { USER_REPOSITORY, HASH_PASSWORD, VERIFY_PASSWORD, CREATE_TOKEN } from './identity.tokens';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserOrmEntity]),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      secret: jwtConfig().secret,
      signOptions: { expiresIn: jwtConfig().expiresIn } as import('jsonwebtoken').SignOptions,
    }),
  ],
  controllers: [AuthController],
  providers: [
    JwtStrategy,
    AuthDomainService,
    RegisterHandler,
    LoginHandler,
    GetProfileHandler,
    AuthJwtService,
    BcryptService,
    UserRepositoryImpl,
    {
      provide: USER_REPOSITORY,
      useExisting: UserRepositoryImpl,
    },
    {
      provide: HASH_PASSWORD,
      useExisting: BcryptService,
    },
    {
      provide: VERIFY_PASSWORD,
      useExisting: BcryptService,
    },
    {
      provide: CREATE_TOKEN,
      useExisting: AuthJwtService,
    },
  ],
  exports: [USER_REPOSITORY],
})
export class IdentityModule {}
