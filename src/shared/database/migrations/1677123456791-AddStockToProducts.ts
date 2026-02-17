import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class AddStockToProducts1677123456791 implements MigrationInterface {
  name = 'AddStockToProducts1677123456791';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumn(
      'products',
      new TableColumn({
        name: 'stock',
        type: 'int',
        default: 0,
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropColumn('products', 'stock');
  }
}
