import { EntityBase } from '../../../../shared/common/base/entity.base';
import { Price } from '../value-objects/price.value-object';
import { ProductImage } from './product-image.entity';

export class Product extends EntityBase {
  constructor(
    public readonly _id: string,
    public readonly merchantId: string,
    public readonly name: string,
    public readonly description: string,
    public readonly price: Price,
    public readonly stock: number,
    public readonly images: ProductImage[] = [],
  ) {
    super();
  }

  get id(): string {
    return this._id;
  }
}
