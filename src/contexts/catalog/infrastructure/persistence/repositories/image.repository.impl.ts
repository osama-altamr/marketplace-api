import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductImage } from '../../../domain/entities/product-image.entity';
import { IImageRepository } from '../../../domain/repositories/image.repository.interface';
import { ProductImageMapper } from '../mappers/product-image.mapper';
import { ProductImageOrmEntity } from '../entities/product-image.orm-entity';

@Injectable()
export class ImageRepositoryImpl implements IImageRepository {
  constructor(
    @InjectRepository(ProductImageOrmEntity)
    private readonly typeOrmRepo: Repository<ProductImageOrmEntity>,
  ) {}

  async findByProductId(productId: string): Promise<ProductImage[]> {
    const rows = await this.typeOrmRepo.find({
      where: { productId },
      order: { order: 'ASC' },
    });
    return rows.map((row) => ProductImageMapper.toDomain(row));
  }

  async save(image: ProductImage): Promise<ProductImage> {
    const orm = ProductImageMapper.toOrm(image);
    const saved = await this.typeOrmRepo.save(orm);
    return ProductImageMapper.toDomain(saved);
  }

  async delet(id: string): Promise<void> {
    await this.typeOrmRepo.delete(id);
  }
}
