import { IsString, IsNumber, IsOptional, IsBoolean, IsArray, Min } from 'class-validator';

export class CreateBikeDto {
  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  slug?: string;

  @IsString()
  brandId!: string;

  @IsString()
  categoryId!: string;

  @IsNumber()
  @Min(0)
  priceTTC!: number;

  @IsOptional()
  @IsNumber()
  priceHT?: number;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  shortDescription?: string;

  @IsOptional()
  @IsString()
  motorBrand?: string;

  @IsOptional()
  @IsNumber()
  motorPower?: number;

  @IsOptional()
  @IsNumber()
  batteryCapacity?: number;

  @IsOptional()
  @IsNumber()
  range?: number;

  @IsOptional()
  @IsNumber()
  weight?: number;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  frameSize?: string[];

  @IsOptional()
  @IsString()
  imageUrl?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  imageUrls?: string[];

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsBoolean()
  isFeatured?: boolean;

  @IsOptional()
  @IsBoolean()
  isNew?: boolean;

  @IsOptional()
  @IsNumber()
  sortOrder?: number;
}

export class UpdateBikeDto extends CreateBikeDto {}

export class CreateBrandDto {
  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  logoUrl?: string;

  @IsOptional()
  @IsBoolean()
  isFrench?: boolean;

  @IsOptional()
  @IsString()
  website?: string;

  @IsOptional()
  @IsNumber()
  sortOrder?: number;
}

export class CreateCategoryDto {
  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  slug?: string;

  @IsOptional()
  @IsString()
  icon?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsNumber()
  sortOrder?: number;
}
