import { Controller, Post, Body, Get } from '@nestjs/common';
import { Public } from '../../common/decorators/public.decorator';
import { calculateFull } from '@velocalc/calculator-engine';
import { IsNumber, IsArray, IsOptional, IsObject } from 'class-validator';

class CalculateDto {
  @IsNumber()
  bikePriceTTC!: number;

  @IsArray()
  services!: Array<{ id: string; name: string; priceTTC: number }>;

  @IsNumber()
  leaseDuration!: number;

  @IsNumber()
  @IsOptional()
  employerContribution?: number;

  @IsNumber()
  @IsOptional()
  fmdMonthly?: number;

  @IsObject()
  config!: {
    tvaRate: number;
    socialChargesRate: number;
    incomeTaxRate: number;
    insuranceMonthlyRate: number;
    insuranceIsFixed: boolean;
    insurancePercentage: number;
    ticketRestoEmployerShare: number;
    fmdMaxMonthly: number;
    residualValuePercent: number;
    resaleMinPercent: number;
    resaleMaxPercent: number;
    classicMaintenanceYearly: number;
    classicInsuranceYearly: number;
  };
}

@Controller()
export class CalculatorController {
  @Public()
  @Post('calculator/calculate')
  calculate(@Body() dto: CalculateDto) {
    return calculateFull({
      bikePriceTTC: dto.bikePriceTTC,
      services: dto.services,
      leaseDuration: dto.leaseDuration,
      employerContribution: dto.employerContribution ?? 0,
      fmdMonthly: dto.fmdMonthly ?? 0,
      config: dto.config,
    });
  }

  @Public()
  @Get('health')
  health() {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }
}
