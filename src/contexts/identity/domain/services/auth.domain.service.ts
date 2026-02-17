import { User } from '../entities/user.entity';
import { Email } from '../value-objects/email.value-object';
import { Role } from '../value-objects/role.value-object';

export class AuthDomainService {
  validateRegistration(email: Email, password: string): void {
    if (!password || password.length < 8) {
      throw new Error('Password must be at least 8 characters');
    }
  }

  createUser(id: string, email: Email, role: Role, passwordHash: string): User {
    return new User(id, email, role, passwordHash);
  }
}
