import { EntityBase } from '../../../../shared/common/base/entity.base';
import { ImageUrl } from '../value-objects/image-url.value-object';

export class ProductImage extends EntityBase {
  constructor(
    public readonly _id: string,
    public readonly productId: string,
    public readonly url: ImageUrl,
    public readonly order: number,
  ) {
    super();
  }

  get id(): string {
    return this._id;
  }
}
