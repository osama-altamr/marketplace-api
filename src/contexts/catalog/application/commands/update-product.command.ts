export class UpdateProductCommand {
  constructor(
    public readonly productId: string,
    public readonly merchantId: string,
    public readonly name?: string,
    public readonly description?: string,
    public readonly priceAmount?: number,
    public readonly priceCurrency?: string,
    public readonly stock?: number,
    public readonly imageUrls?: string[],
  ) {}
}
