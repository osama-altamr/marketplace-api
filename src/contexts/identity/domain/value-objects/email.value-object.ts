import { ValueObjectBase } from '../../../../shared/common/base/value-object.base';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export class Email extends ValueObjectBase {
  constructor(public readonly value: string) {
    super();
    if (!EMAIL_REGEX.test(value)) {
      throw new Error('Invalid email format');
    }
  }

  equals(other: ValueObjectBase): boolean {
    return other instanceof Email && other.value === this.value;
  }
}
