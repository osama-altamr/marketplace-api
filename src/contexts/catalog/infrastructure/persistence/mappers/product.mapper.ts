import { Product } from '../../../domain/entities/product.entity';
import { Price } from '../../../domain/value-objects/price.value-object';
import { ProductOrmEntity } from '../entities/product.orm-entity';

export class ProductMapper {
  static toDomain(orm: ProductOrmEntity): Product {
    return new Product(
      orm.id,
      orm.merchantId,
      orm.name,
      orm.description,
      new Price(Number(orm.priceAmount), orm.priceCurrency ?? 'USD'),
      orm.stock ?? 0,
      [],
    );
  }

  static toOrm(domain: Product): ProductOrmEntity {
    const orm = new ProductOrmEntity();
    orm.id = domain.id;
    orm.merchantId = domain.merchantId;
    orm.name = domain.name;
    orm.description = domain.description;
    orm.priceAmount = domain.price.amount;
    orm.priceCurrency = domain.price.currency;
    orm.stock = domain.stock;
    return orm;
  }
}
