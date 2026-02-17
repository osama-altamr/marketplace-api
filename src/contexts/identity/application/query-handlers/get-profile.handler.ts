import { Inject, Injectable } from '@nestjs/common';
import { GetProfileQuery } from '../queries/get-profile.query';
import type { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { USER_REPOSITORY } from '../../identity.tokens';

@Injectable()
export class GetProfileHandler {
  constructor(@Inject(USER_REPOSITORY) private readonly userRepository: IUserRepository) {}

  async execute(query: GetProfileQuery): Promise<{ id: string; email: string; role: string } | null> {
    const user = await this.userRepository.findById(query.userId);
    if (!user) return null;
    return {
      id: user.id,
      email: user.email.value,
      role: user.role.value,
    };
  }
}
