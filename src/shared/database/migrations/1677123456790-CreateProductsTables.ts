import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
} from 'typeorm';

export class CreateProductsTables1677123456790 implements MigrationInterface {
  name = 'CreateProductsTables1677123456790';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`);

    await queryRunner.createTable(
      new Table({
        name: 'products',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            generationStrategy: 'uuid',
            default: 'uuid_generate_v4()',
          },
          {
            name: 'merchantId',
            type: 'uuid',
          },
          {
            name: 'name',
            type: 'varchar',
            length: '255',
          },
          {
            name: 'description',
            type: 'text',
          },
          {
            name: 'priceAmount',
            type: 'decimal',
            precision: 12,
            scale: 2,
          },
          {
            name: 'priceCurrency',
            type: 'varchar',
            length: '3',
          },
          {
            name: 'createdAt',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'updatedAt',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
      true,
    );

    await queryRunner.createTable(
      new Table({
        name: 'product_images',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            generationStrategy: 'uuid',
            default: 'uuid_generate_v4()',
          },
          {
            name: 'productId',
            type: 'uuid',
          },
          {
            name: 'url',
            type: 'varchar',
            length: '2048',
          },
          {
            name: 'order',
            type: 'int',
          },
          {
            name: 'createdAt',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
      true,
    );

    await queryRunner.createIndex(
      'products',
      new TableIndex({
        name: 'IDX_PRODUCTS_MERCHANT',
        columnNames: ['merchantId'],
      }),
    );

    await queryRunner.createIndex(
      'product_images',
      new TableIndex({
        name: 'IDX_PRODUCT_IMAGES_PRODUCT',
        columnNames: ['productId'],
      }),
    );

    await queryRunner.createForeignKey(
      'product_images',
      new TableForeignKey({
        name: 'FK_PRODUCT_IMAGES_PRODUCT',
        columnNames: ['productId'],
        referencedTableName: 'products',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropForeignKey('product_images', 'FK_PRODUCT_IMAGES_PRODUCT');
    await queryRunner.dropIndex('product_images', 'IDX_PRODUCT_IMAGES_PRODUCT');
    await queryRunner.dropTable('product_images');
    await queryRunner.dropIndex('products', 'IDX_PRODUCTS_MERCHANT');
    await queryRunner.dropTable('products');
  }
}
