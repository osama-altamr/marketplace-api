import { User } from '../../../domain/entities/user.entity';
import { Email } from '../../../domain/value-objects/email.value-object';
import { Role } from '../../../domain/value-objects/role.value-object';
import { UserOrmEntity } from '../entities/user.orm-entity';

export class UserMapper {
  static toDomain(orm: UserOrmEntity): User {
    return new User(orm.id, new Email(orm.email), new Role(orm.role as 'Merchant' | 'Customer'), orm.passwordHash);
  }

  static toOrm(domain: User): UserOrmEntity {
    const orm = new UserOrmEntity();
    orm.id = domain.id;
    orm.email = domain.email.value;
    orm.role = domain.role.value;
    orm.passwordHash = domain.passwordHash;
    return orm;
  }
}
