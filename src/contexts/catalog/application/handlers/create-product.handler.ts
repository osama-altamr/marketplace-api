import { randomUUID } from 'crypto';
import { Inject, Injectable } from '@nestjs/common';
import { CreateProductCommand } from '../commands/create-product.command';
import type { IProductRepository } from '../../domain/repositories/product.repository.interface';
import type { IImageRepository } from '../../domain/repositories/image.repository.interface';
import { ProductDomainService } from '../../domain/services/product.domain.service';
import { Price } from '../../domain/value-objects/price.value-object';
import { ProductImage } from '../../domain/entities/product-image.entity';
import { ImageUrl } from '../../domain/value-objects/image-url.value-object';
import { PRODUCT_REPOSITORY, IMAGE_REPOSITORY } from '../../catalog.tokens';

@Injectable()
export class CreateProductHandler {
  constructor(
    @Inject(PRODUCT_REPOSITORY) private readonly productRepository: IProductRepository,
    @Inject(IMAGE_REPOSITORY) private readonly imageRepository: IImageRepository,
    private readonly productDomainService: ProductDomainService,
  ) {}

  async execute(command: CreateProductCommand): Promise<{ id: string }> {
    const price = new Price(command.priceAmount, command.priceCurrency);
    this.productDomainService.validateProduct(
      command.name,
      command.description,
      price,
      command.stock,
    );
    const urls = command.imageUrls ?? [];
    this.productDomainService.validateProductImages(urls.length);
    const product = this.productDomainService.createProduct(
      randomUUID(),
      command.merchantId,
      command.name,
      command.description,
      price,
      command.stock,
    );
    await this.productRepository.save(product);
    for (let i = 0; i < urls.length; i++) {
      const img = new ProductImage(randomUUID(), product.id, new ImageUrl(urls[i]), i);
      await this.imageRepository.save(img);
    }
    return { id: product.id };
  }
}
