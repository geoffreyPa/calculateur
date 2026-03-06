export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
export type LeadSource = 'simulator' | 'contact_form' | 'import' | 'manual';

export interface Lead {
  id: string;
  clientId: string;
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  phone?: string | null;
  company?: string | null;
  jobTitle?: string | null;
  selectedBikeName?: string | null;
  selectedBikePrice?: number | null;
  financingMethod?: string | null;
  monthlyEstimate?: number | null;
  totalSavings?: number | null;
  simulationData?: Record<string, unknown> | null;
  status: LeadStatus;
  source: LeadSource;
  notes?: string | null;
  externalCrmId?: string | null;
  crmSyncedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface LeadInteraction {
  id: string;
  leadId: string;
  type: string;
  description?: string | null;
  metadata?: Record<string, unknown> | null;
  createdAt: Date;
}

export interface CreateLeadDto {
  clientId: string;
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  company?: string;
  jobTitle?: string;
  selectedBikeName?: string;
  selectedBikePrice?: number;
  financingMethod?: string;
  monthlyEstimate?: number;
  totalSavings?: number;
  simulationData?: Record<string, unknown>;
  source?: LeadSource;
}

export interface UpdateLeadDto {
  status?: LeadStatus;
  notes?: string;
  externalCrmId?: string;
}

export interface CreateLeadInteractionDto {
  type: string;
  description?: string;
  metadata?: Record<string, unknown>;
}

export interface AnalyticsEvent {
  id: string;
  clientId: string;
  sessionId?: string | null;
  eventType: string;
  eventData?: Record<string, unknown> | null;
  page?: string | null;
  createdAt: Date;
}

export interface CreateAnalyticsEventDto {
  clientId: string;
  sessionToken?: string;
  eventType: string;
  eventData?: Record<string, unknown>;
  page?: string;
}

export interface CreateAnalyticsSessionDto {
  clientId: string;
  referrer?: string;
  isEmbed?: boolean;
}

export interface AnalyticsSession {
  id: string;
  clientId: string;
  sessionToken: string;
  userAgent?: string | null;
  ipHash?: string | null;
  referrer?: string | null;
  isEmbed: boolean;
  startedAt: Date;
  lastActivityAt: Date;
}

export interface AnalyticsOverview {
  totalSessions: number;
  totalSimulations: number;
  totalLeads: number;
  conversionRate: number;
  topBikes: Array<{ bikeName: string; count: number }>;
  financingMethodBreakdown: Array<{ method: string; count: number }>;
  dailyActivity: Array<{ date: string; sessions: number; simulations: number }>;
}
