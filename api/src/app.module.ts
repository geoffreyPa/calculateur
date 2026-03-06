import { Module } from '@nestjs/common';
import { APP_GUARD, APP_FILTER } from '@nestjs/core';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { ClientsModule } from './modules/clients/clients.module';
import { BikesModule } from './modules/bikes/bikes.module';
import { ServicesModule } from './modules/services/services.module';
import { CalculatorModule } from './modules/calculator/calculator.module';
import { CrmModule } from './modules/crm/crm.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';
import { PdfModule } from './modules/pdf/pdf.module';
import { UsersModule } from './modules/users/users.module';
import { MediaModule } from './modules/media/media.module';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';
import { AllExceptionsFilter } from './common/filters/http-exception.filter';
import { Reflector } from '@nestjs/core';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    ClientsModule,
    BikesModule,
    ServicesModule,
    CalculatorModule,
    CrmModule,
    AnalyticsModule,
    PdfModule,
    UsersModule,
    MediaModule,
  ],
  providers: [
    Reflector,
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_FILTER,
      useClass: AllExceptionsFilter,
    },
  ],
})
export class AppModule {}
