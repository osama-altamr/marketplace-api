import { ProductImage } from '../../../domain/entities/product-image.entity';
import { ImageUrl } from '../../../domain/value-objects/image-url.value-object';
import { ProductImageOrmEntity } from '../entities/product-image.orm-entity';

export class ProductImageMapper {
  static toDomain(orm: ProductImageOrmEntity): ProductImage {
    return new ProductImage(orm.id, orm.productId, new ImageUrl(orm.url), orm.order);
  }

  static toOrm(domain: ProductImage): ProductImageOrmEntity {
    const orm = new ProductImageOrmEntity();
    orm.id = domain.id;
    orm.productId = domain.productId;
    orm.url = domain.url.value;
    orm.order = domain.order;
    return orm;
  }
}
