import {
  IsString,
  IsOptional,
  IsBoolean,
  IsEmail,
  IsUrl,
  IsArray,
  IsDateString,
  Matches,
} from 'class-validator';

export class CreateClientDto {
  @IsString()
  name!: string;

  @IsString()
  @Matches(/^[a-z0-9-]+$/, { message: 'Slug must be lowercase alphanumeric with dashes' })
  slug!: string;

  @IsOptional()
  @IsBoolean()
  isDefault?: boolean;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsDateString()
  expiresAt?: string;

  @IsOptional()
  @IsString()
  logoUrl?: string;

  @IsOptional()
  @IsString()
  faviconUrl?: string;

  @IsOptional()
  @IsString()
  primaryColor?: string;

  @IsOptional()
  @IsString()
  secondaryColor?: string;

  @IsOptional()
  @IsString()
  accentColor?: string;

  @IsOptional()
  @IsString()
  backgroundColor?: string;

  @IsOptional()
  @IsString()
  fontFamily?: string;

  @IsOptional()
  @IsString()
  borderRadius?: string;

  @IsOptional()
  @IsString()
  customCSS?: string;

  @IsOptional()
  @IsString()
  headerTitle?: string;

  @IsOptional()
  @IsString()
  headerSubtitle?: string;

  @IsOptional()
  @IsString()
  catalogTitle?: string;

  @IsOptional()
  @IsString()
  welcomeMessage?: string;

  @IsOptional()
  @IsString()
  footerText?: string;

  @IsOptional()
  @IsBoolean()
  showCatalog?: boolean;

  @IsOptional()
  @IsBoolean()
  showAdvantages?: boolean;

  @IsOptional()
  @IsBoolean()
  showComparison?: boolean;

  @IsOptional()
  @IsBoolean()
  showPoweredBy?: boolean;

  @IsOptional()
  @IsBoolean()
  showPdfExport?: boolean;

  @IsOptional()
  @IsBoolean()
  showContactForm?: boolean;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  allowedDomains?: string[];

  @IsOptional()
  @IsBoolean()
  allowEmbed?: boolean;

  @IsOptional()
  @IsEmail()
  contactEmail?: string;

  @IsOptional()
  @IsString()
  webhookUrl?: string;
}

export class UpdateClientDto extends CreateClientDto {}

export class UpdateClientBikesDto {
  @IsArray()
  bikes!: Array<{
    bikeId: string;
    customPrice?: number;
    isFeatured?: boolean;
    sortOrder?: number;
  }>;
}

export class UpdateClientServicesDto {
  @IsArray()
  services!: Array<{
    serviceId: string;
    isEnabled?: boolean;
    isPreSelected?: boolean;
    customPrice?: number;
  }>;
}

export class UpdateClientAdvantagesDto {
  @IsArray()
  advantages!: Array<{
    id?: string;
    title: string;
    description?: string;
    icon?: string;
    sortOrder?: number;
  }>;
}
