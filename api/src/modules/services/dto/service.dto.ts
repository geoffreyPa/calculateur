import { IsString, IsNumber, IsOptional, IsBoolean, Min } from 'class-validator';

export class CreateServiceDto {
  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  slug?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsNumber()
  @Min(0)
  priceTTC!: number;

  @IsOptional()
  @IsString()
  priceType?: string;

  @IsOptional()
  @IsNumber()
  percentageBase?: number;

  @IsOptional()
  @IsString()
  icon?: string;

  @IsOptional()
  @IsBoolean()
  isMandatory?: boolean;

  @IsOptional()
  @IsNumber()
  sortOrder?: number;
}

export class UpdateServiceDto extends CreateServiceDto {}
