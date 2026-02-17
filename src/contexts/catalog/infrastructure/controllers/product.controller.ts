import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { CreateProductCommand } from '../../application/commands/create-product.command';
import { UpdateProductCommand } from '../../application/commands/update-product.command';
import { CreateProductHandler } from '../../application/handlers/create-product.handler';
import { UpdateProductHandler } from '../../application/handlers/update-product.handler';
import { GetProductQuery } from '../../application/queries/get-product.query';
import { GetProductHandler } from '../../application/query-handlers/get-product.handler';
import { ProductDto } from '../../application/dtos/product.dto';
import { UpdateProductDto } from '../../application/dtos/update-product.dto';
import { JwtAuthGuard } from '../../../../shared/common/guards/jwt-auth.guard';
import { RolesGuard } from '../../../../shared/common/guards/roles.guard';
import { Roles } from '../../../../shared/common/decorators/roles.decorator';
import { CurrentUser } from '../../../../shared/common/decorators/current-user.decorator';

@Controller('products')
export class ProductController {
  constructor(
    private readonly createProductHandler: CreateProductHandler,
    private readonly updateProductHandler: UpdateProductHandler,
    private readonly getProductHandler: GetProductHandler,
  ) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Merchant')
  async create(@CurrentUser() user: { sub: string }, @Body() dto: ProductDto) {
    const command = new CreateProductCommand(
      user.sub,
      dto.name,
      dto.description,
      dto.priceAmount,
      dto.priceCurrency,
      dto.stock,
      dto.imageUrls ?? [],
    );
    return this.createProductHandler.execute(command);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Merchant')
  async update(
    @Param('id') id: string,
    @CurrentUser() user: { sub: string },
    @Body() dto: UpdateProductDto,
  ) {
    const command = new UpdateProductCommand(
      id,
      user.sub,
      dto.name,
      dto.description,
      dto.priceAmount,
      dto.priceCurrency,
      dto.stock,
      dto.imageUrls,
    );
    return this.updateProductHandler.execute(command);
  }

  @Get(':id')
  async getOne(@Param('id') id: string) {
    const query = new GetProductQuery(id);
    return this.getProductHandler.execute(query);
  }
}
