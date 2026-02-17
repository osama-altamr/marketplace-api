import { ProductImage } from '../entities/product-image.entity';

export interface IImageRepository {
  findByProductId(productId: string): Promise<ProductImage[]>;
  save(image: ProductImage): Promise<ProductImage>;
  delet(id: string): Promise<void>;
}
