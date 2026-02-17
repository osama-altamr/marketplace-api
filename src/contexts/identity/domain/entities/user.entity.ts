import { EntityBase } from '../../../../shared/common/base/entity.base';
import { Email } from '../value-objects/email.value-object';
import { Role } from '../value-objects/role.value-object';

export class User extends EntityBase {
  constructor(
    public readonly _id: string,
    public readonly email: Email,
    public readonly role: Role,
    public readonly passwordHash: string,
  ) {
    super();
  }

  get id(): string {
    return this._id;
  }
}
