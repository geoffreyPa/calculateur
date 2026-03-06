import { Controller, Get, Post, Body, Query, Param, UseGuards, Req } from '@nestjs/common';
import { Request } from 'express';
import { AnalyticsService } from './analytics.service';
import { Public } from '../../common/decorators/public.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@Controller()
@UseGuards(JwtAuthGuard)
export class AnalyticsController {
  constructor(private analyticsService: AnalyticsService) {}

  @Public()
  @Post('analytics/session')
  createSession(
    @Body() dto: { clientId: string; referrer?: string; isEmbed?: boolean },
    @Req() req: Request,
  ) {
    const ip = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress;
    return this.analyticsService.createSession({
      ...dto,
      userAgent: req.headers['user-agent'],
      ip: typeof ip === 'string' ? ip : undefined,
    });
  }

  @Public()
  @Post('analytics/event')
  trackEvent(
    @Body() dto: {
      clientId: string;
      sessionToken?: string;
      eventType: string;
      eventData?: Record<string, unknown>;
      page?: string;
    },
  ) {
    return this.analyticsService.trackEvent(dto);
  }

  @Get('admin/analytics/overview')
  getOverview(@Query('days') days?: string) {
    return this.analyticsService.getOverview(days ? parseInt(days, 10) : 30);
  }

  @Get('admin/analytics/clients/:id')
  getClientStats(@Param('id') id: string, @Query('days') days?: string) {
    return this.analyticsService.getClientStats(id, days ? parseInt(days, 10) : 30);
  }
}
