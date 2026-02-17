import { randomUUID } from 'crypto';
import { Inject, Injectable } from '@nestjs/common';
import { UpdateProductCommand } from '../commands/update-product.command';
import type { IProductRepository } from '../../domain/repositories/product.repository.interface';
import type { IImageRepository } from '../../domain/repositories/image.repository.interface';
import { Product } from '../../domain/entities/product.entity';
import { Price } from '../../domain/value-objects/price.value-object';
import { ProductImage } from '../../domain/entities/product-image.entity';
import { ImageUrl } from '../../domain/value-objects/image-url.value-object';
import { ProductDomainService } from '../../domain/services/product.domain.service';
import { PRODUCT_REPOSITORY, IMAGE_REPOSITORY } from '../../catalog.tokens';

@Injectable()
export class UpdateProductHandler {
  constructor(
    @Inject(PRODUCT_REPOSITORY) private readonly productRepository: IProductRepository,
    @Inject(IMAGE_REPOSITORY) private readonly imageRepository: IImageRepository,
    private readonly productDomainService: ProductDomainService,
  ) {}

  async execute(command: UpdateProductCommand): Promise<{ id: string }> {
    const product = await this.productRepository.findById(command.productId);
    if (!product) throw new Error('Product not found');
    if (product.merchantId !== command.merchantId) throw new Error('Forbidden');

    const price =
      command.priceAmount != null && command.priceCurrency != null
        ? new Price(command.priceAmount, command.priceCurrency)
        : product.price;

    const stock = command.stock ?? product.stock;
    this.productDomainService.validateProduct(
      command.name ?? product.name,
      command.description ?? product.description,
      price,
      stock,
    );
    const updated = new Product(
      product._id,
      product.merchantId,
      command.name ?? product.name,
      command.description ?? product.description,
      price,
      stock,
      product.images,
    );
    await this.productRepository.save(updated);

    if (command.imageUrls !== undefined) {
      this.productDomainService.validateProductImages(command.imageUrls.length);
      const existing = await this.imageRepository.findByProductId(product.id);
      const newUrls = command.imageUrls;
      const usedExistingIds = new Set<string>();

      for (let i = 0; i < newUrls.length; i++) {
        const url = newUrls[i];
        const existingImg = existing.find(
          (img) => img.url.value === url && !usedExistingIds.has(img.id),
        );
        if (existingImg) {
          usedExistingIds.add(existingImg.id);
          if (existingImg.order !== i) {
            const updated = new ProductImage(existingImg.id, product.id, existingImg.url, i);
            await this.imageRepository.save(updated);
          }
        } else {
          const img = new ProductImage(randomUUID(), product.id, new ImageUrl(url), i);
          await this.imageRepository.save(img);
        }
      }

      for (const img of existing) {
        if (!newUrls.includes(img.url.value)) {
          await this.imageRepository.delet(img.id);
        }
      }
    }
    return { id: product.id };
  }
}
