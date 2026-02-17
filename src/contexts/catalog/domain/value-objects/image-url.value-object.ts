import { ValueObjectBase } from '../../../../shared/common/base/value-object.base';

const URL_REGEX = /^https?:\/\/.+/;

export class ImageUrl extends ValueObjectBase {
  constructor(public readonly value: string) {
    super();
    if (!value?.length) throw new Error('Image URL is required');
    if (!URL_REGEX.test(value)) throw new Error('Invalid image URL format');
  }

  equals(other: ValueObjectBase): boolean {
    return other instanceof ImageUrl && other.value === this.value;
  }
}
