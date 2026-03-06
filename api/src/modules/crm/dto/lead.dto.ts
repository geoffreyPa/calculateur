import { IsString, IsEmail, IsOptional, IsNumber, IsObject } from 'class-validator';

export class CreateLeadDto {
  @IsString()
  clientId!: string;

  @IsEmail()
  email!: string;

  @IsOptional()
  @IsString()
  firstName?: string;

  @IsOptional()
  @IsString()
  lastName?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  company?: string;

  @IsOptional()
  @IsString()
  jobTitle?: string;

  @IsOptional()
  @IsString()
  selectedBikeName?: string;

  @IsOptional()
  @IsNumber()
  selectedBikePrice?: number;

  @IsOptional()
  @IsString()
  financingMethod?: string;

  @IsOptional()
  @IsNumber()
  monthlyEstimate?: number;

  @IsOptional()
  @IsNumber()
  totalSavings?: number;

  @IsOptional()
  @IsObject()
  simulationData?: Record<string, unknown>;

  @IsOptional()
  @IsString()
  source?: string;
}

export class UpdateLeadDto {
  @IsOptional()
  @IsString()
  status?: string;

  @IsOptional()
  @IsString()
  notes?: string;

  @IsOptional()
  @IsString()
  externalCrmId?: string;
}

export class CreateLeadInteractionDto {
  @IsString()
  type!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;
}
