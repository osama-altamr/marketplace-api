import { Product } from '../entities/product.entity';
import { Price } from '../value-objects/price.value-object';

const MIN_IMAGES = 1;
const MAX_IMAGES = 5;

export class ProductDomainService {
  validateProduct(name: string, description: string, price: Price, stock: number): void {
    if (!name?.trim()) throw new Error('Product name is required');
    if (!description?.trim()) throw new Error('Product description is required');
    if (stock < 0) throw new Error('Stock cannot be negative');
  }

  validateProductImages(count: number): void {
    if (count < MIN_IMAGES) throw new Error('At least 1 image is required per product');
    if (count > MAX_IMAGES) throw new Error('Maximum 5 images allowed per product');
  }

  createProduct(
    id: string,
    merchantId: string,
    name: string,
    description: string,
    price: Price,
    stock: number,
  ): Product {
    return new Product(id, merchantId, name, description, price, stock, []);
  }
}
