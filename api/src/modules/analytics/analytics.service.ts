import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { v4 as uuidv4 } from 'uuid';
import * as crypto from 'crypto';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async createSession(dto: {
    clientId: string;
    referrer?: string;
    isEmbed?: boolean;
    userAgent?: string;
    ip?: string;
  }) {
    const ipHash = dto.ip ? crypto.createHash('sha256').update(dto.ip).digest('hex') : undefined;
    const session = await this.prisma.analyticsSession.create({
      data: {
        clientId: dto.clientId,
        sessionToken: uuidv4(),
        referrer: dto.referrer,
        isEmbed: dto.isEmbed ?? false,
        userAgent: dto.userAgent,
        ipHash,
      },
    });
    return { sessionToken: session.sessionToken };
  }

  async trackEvent(dto: {
    clientId: string;
    sessionToken?: string;
    eventType: string;
    eventData?: Record<string, unknown>;
    page?: string;
  }) {
    let sessionId: string | undefined;
    if (dto.sessionToken) {
      const session = await this.prisma.analyticsSession.findUnique({
        where: { sessionToken: dto.sessionToken },
      });
      if (session) {
        sessionId = session.id;
        await this.prisma.analyticsSession.update({
          where: { id: session.id },
          data: { lastActivityAt: new Date() },
        });
      }
    }

    return this.prisma.analyticsEvent.create({
      data: {
        clientId: dto.clientId,
        sessionId,
        eventType: dto.eventType,
        eventData: (dto.eventData ?? {}) as object,
        page: dto.page,
      },
    });
  }

  async getOverview(days = 30) {
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    const [totalSessions, totalSimulations, totalLeads] = await Promise.all([
      this.prisma.analyticsSession.count({ where: { startedAt: { gte: since } } }),
      this.prisma.analyticsEvent.count({
        where: { eventType: 'simulation_complete', createdAt: { gte: since } },
      }),
      this.prisma.lead.count({ where: { createdAt: { gte: since } } }),
    ]);

    const conversionRate = totalSimulations > 0 ? (totalLeads / totalSimulations) * 100 : 0;

    // Top bikes from simulation events
    const bikeEvents = await this.prisma.analyticsEvent.findMany({
      where: { eventType: 'bike_selected', createdAt: { gte: since } },
      select: { eventData: true },
    });

    const bikeCount: Record<string, number> = {};
    for (const evt of bikeEvents) {
      const data = evt.eventData as Record<string, unknown> | null;
      const name = data?.bikeName as string | undefined;
      if (name) bikeCount[name] = (bikeCount[name] ?? 0) + 1;
    }
    const topBikes = Object.entries(bikeCount)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([bikeName, count]) => ({ bikeName, count }));

    // Financing method breakdown
    const methodEvents = await this.prisma.analyticsEvent.findMany({
      where: { eventType: 'financing_selected', createdAt: { gte: since } },
      select: { eventData: true },
    });

    const methodCount: Record<string, number> = {};
    for (const evt of methodEvents) {
      const data = evt.eventData as Record<string, unknown> | null;
      const method = data?.method as string | undefined;
      if (method) methodCount[method] = (methodCount[method] ?? 0) + 1;
    }
    const financingMethodBreakdown = Object.entries(methodCount).map(([method, count]) => ({
      method,
      count,
    }));

    return {
      totalSessions,
      totalSimulations,
      totalLeads,
      conversionRate: Math.round(conversionRate * 10) / 10,
      topBikes,
      financingMethodBreakdown,
      period: days,
    };
  }

  async getClientStats(clientId: string, days = 30) {
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
    const [sessions, simulations, leads] = await Promise.all([
      this.prisma.analyticsSession.count({ where: { clientId, startedAt: { gte: since } } }),
      this.prisma.analyticsEvent.count({
        where: { clientId, eventType: 'simulation_complete', createdAt: { gte: since } },
      }),
      this.prisma.lead.count({ where: { clientId, createdAt: { gte: since } } }),
    ]);
    return { sessions, simulations, leads, period: days };
  }
}
