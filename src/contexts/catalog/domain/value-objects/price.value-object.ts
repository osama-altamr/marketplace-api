import { ValueObjectBase } from '../../../../shared/common/base/value-object.base';

export class Price extends ValueObjectBase {
  constructor(
    public readonly amount: number,
    public readonly currency: string,
  ) {
    super();
    if (amount < 0) throw new Error('Price cannot be negative');
    if (!currency?.length) throw new Error('Currency is required');
  }

  equals(other: ValueObjectBase): boolean {
    return other instanceof Price && other.amount === this.amount && other.currency === this.currency;
  }
}
