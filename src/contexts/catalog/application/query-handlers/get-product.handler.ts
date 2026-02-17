import { Inject, Injectable } from '@nestjs/common';
import { GetProductQuery } from '../queries/get-product.query';
import type { IProductRepository } from '../../domain/repositories/product.repository.interface';
import type { IImageRepository } from '../../domain/repositories/image.repository.interface';
import { PRODUCT_REPOSITORY, IMAGE_REPOSITORY } from '../../catalog.tokens';

export type GetProductResult = {
  id: string;
  merchantId: string;
  name: string;
  description: string;
  price: { amount: number; currency: string };
  stock: number;
  images: { id: string; url: string; order: number }[];
};

@Injectable()
export class GetProductHandler {
  constructor(
    @Inject(PRODUCT_REPOSITORY)
    private readonly productRepository: IProductRepository,
    @Inject(IMAGE_REPOSITORY)
    private readonly imageRepository: IImageRepository,
  ) {}

  async execute(query: GetProductQuery): Promise<GetProductResult | null> {
    const product = await this.productRepository.findById(query.productId);
    if (!product) return null;
    const images = await this.imageRepository.findByProductId(product.id);
    return {
      id: product.id,
      merchantId: product.merchantId,
      name: product.name,
      description: product.description,
      price: {
        amount: product.price.amount,
        currency: product.price.currency,
      },
      stock: product.stock,
      images: images.map((img) => ({
        id: img.id,
        url: img.url.value,
        order: img.order,
      })),
    };
  }
}
