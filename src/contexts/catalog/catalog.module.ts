import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductController } from './infrastructure/controllers/product.controller';
import { CreateProductHandler } from './application/handlers/create-product.handler';
import { UpdateProductHandler } from './application/handlers/update-product.handler';
import { GetProductHandler } from './application/query-handlers/get-product.handler';
import { ProductRepositoryImpl } from './infrastructure/persistence/repositories/product.repository.impl';
import { ImageRepositoryImpl } from './infrastructure/persistence/repositories/image.repository.impl';
import { ProductOrmEntity } from './infrastructure/persistence/entities/product.orm-entity';
import { ProductImageOrmEntity } from './infrastructure/persistence/entities/product-image.orm-entity';
import { ProductDomainService } from './domain/services/product.domain.service';
import { RolesGuard } from '../../shared/common/guards/roles.guard';
import { PRODUCT_REPOSITORY, IMAGE_REPOSITORY } from './catalog.tokens';

@Module({
  imports: [TypeOrmModule.forFeature([ProductOrmEntity, ProductImageOrmEntity])],
  controllers: [ProductController],
  providers: [
    RolesGuard,
    ProductDomainService,
    CreateProductHandler,
    UpdateProductHandler,
    GetProductHandler,
    ProductRepositoryImpl,
    ImageRepositoryImpl,
    {
      provide: PRODUCT_REPOSITORY,
      useExisting: ProductRepositoryImpl,
    },
    {
      provide: IMAGE_REPOSITORY,
      useExisting: ImageRepositoryImpl,
    },
  ],
  exports: [PRODUCT_REPOSITORY, IMAGE_REPOSITORY],
})
export class CatalogModule {}
