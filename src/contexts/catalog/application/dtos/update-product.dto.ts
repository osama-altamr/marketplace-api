export class UpdateProductDto {
  name?: string;
  description?: string;
  priceAmount?: number;
  priceCurrency?: string;
  stock?: number;
  imageUrls?: string[];
}
