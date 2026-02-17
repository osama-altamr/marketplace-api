import { randomUUID } from 'crypto';
import { Inject, Injectable } from '@nestjs/common';
import { RegisterCommand } from '../commands/register.command';
import type { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { AuthDomainService } from '../../domain/services/auth.domain.service';
import { Email } from '../../domain/value-objects/email.value-object';
import { Role } from '../../domain/value-objects/role.value-object';
import { USER_REPOSITORY, HASH_PASSWORD } from '../../identity.tokens';

export interface IHashPassword {
  hash(plain: string): Promise<string>;
}

@Injectable()
export class RegisterHandler {
  constructor(
    @Inject(USER_REPOSITORY) private readonly userRepository: IUserRepository,
    private readonly authDomainService: AuthDomainService,
    @Inject(HASH_PASSWORD) private readonly passwordHasher: IHashPassword,
  ) {}

  async execute(command: RegisterCommand): Promise<{ id: string }> {
    const email = new Email(command.email);
    const role = new Role(command.role);
    this.authDomainService.validateRegistration(email, command.password);

    const existing = await this.userRepository.findByEmail(command.email);
    if (existing) throw new Error('Email already registered');

    const hash = await this.passwordHasher.hash(command.password);
    const user = this.authDomainService.createUser(randomUUID(), email, role, hash);
    await this.userRepository.save(user);
    return { id: user.id };
  }
}
