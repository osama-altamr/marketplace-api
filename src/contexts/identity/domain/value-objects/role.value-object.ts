import { ValueObjectBase } from '../../../../shared/common/base/value-object.base';

export type RoleType = 'Merchant' | 'Customer';

export class Role extends ValueObjectBase {
  constructor(public readonly value: RoleType) {
    super();
    if (!['Merchant', 'Customer'].includes(value)) {
      throw new Error('Invalid role');
    }
  }

  equals(other: ValueObjectBase): boolean {
    return other instanceof Role && other.value === this.value;
  }
}
