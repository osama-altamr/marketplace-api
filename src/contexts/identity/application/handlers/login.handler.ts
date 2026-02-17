import { Inject, Injectable } from '@nestjs/common';
import { LoginCommand } from '../commands/login.command';
import type { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { USER_REPOSITORY, VERIFY_PASSWORD, CREATE_TOKEN } from '../../identity.tokens';

export interface IVerifyPassword {
  verify(plain: string, hash: string): Promise<boolean>;
}

export interface ICreateToken {
  create(payload: { sub: string; email: string; role: string }): string;
}

@Injectable()
export class LoginHandler {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
    @Inject(VERIFY_PASSWORD) private readonly passwordVerifier: IVerifyPassword,
    @Inject(CREATE_TOKEN) private readonly tokenCreator: ICreateToken,
  ) {}

  async execute(command: LoginCommand): Promise<{
    accessToken: string;
    user: { id: string; email: string; role: string };
  }> {
    const user = await this.userRepository.findByEmail(command.email);
    if (!user) throw new Error('Invalid credentials');

    const valid = await this.passwordVerifier.verify(command.password, user.passwordHash);
    if (!valid) throw new Error('Invalid credentials');

    const accessToken = this.tokenCreator.create({
      sub: user.id,
      email: user.email.value,
      role: user.role.value,
    });
    return {
      accessToken,
      user: {
        id: user.id,
        email: user.email.value,
        role: user.role.value,
      },
    };
  }
}
