import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateLeadDto, UpdateLeadDto, CreateLeadInteractionDto } from './dto/lead.dto';

@Injectable()
export class CrmService {
  constructor(private prisma: PrismaService) {}

  async createLead(dto: CreateLeadDto) {
    return this.prisma.lead.create({
      data: {
        clientId: dto.clientId,
        email: dto.email,
        firstName: dto.firstName,
        lastName: dto.lastName,
        phone: dto.phone,
        company: dto.company,
        jobTitle: dto.jobTitle,
        selectedBikeName: dto.selectedBikeName,
        selectedBikePrice: dto.selectedBikePrice,
        financingMethod: dto.financingMethod,
        monthlyEstimate: dto.monthlyEstimate,
        totalSavings: dto.totalSavings,
        simulationData: dto.simulationData as object | undefined,
        status: 'new',
        source: dto.source ?? 'simulator',
      },
    });
  }

  async findAllLeads(clientId?: string) {
    return this.prisma.lead.findMany({
      where: clientId ? { clientId } : undefined,
      include: { client: { select: { name: true, slug: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOneLead(id: string) {
    const lead = await this.prisma.lead.findUnique({
      where: { id },
      include: {
        client: { select: { name: true, slug: true } },
        interactions: { orderBy: { createdAt: 'desc' } },
      },
    });
    if (!lead) throw new NotFoundException('Lead not found');
    return lead;
  }

  async updateLead(id: string, dto: UpdateLeadDto) {
    await this.findOneLead(id);
    return this.prisma.lead.update({ where: { id }, data: dto });
  }

  async addInteraction(leadId: string, dto: CreateLeadInteractionDto) {
    await this.findOneLead(leadId);
    return this.prisma.leadInteraction.create({
      data: {
        leadId,
        type: dto.type,
        description: dto.description,
        metadata: dto.metadata as object | undefined,
      },
    });
  }

  async exportLeads(clientId?: string) {
    const leads = await this.findAllLeads(clientId);
    const headers = ['ID', 'Email', 'Prénom', 'Nom', 'Téléphone', 'Entreprise', 'Vélo', 'Prix', 'Méthode', 'Mensualité', 'Économies', 'Statut', 'Date'];
    const rows = leads.map((l) => [
      l.id, l.email, l.firstName ?? '', l.lastName ?? '',
      l.phone ?? '', l.company ?? '', l.selectedBikeName ?? '',
      l.selectedBikePrice ?? '', l.financingMethod ?? '',
      l.monthlyEstimate ?? '', l.totalSavings ?? '',
      l.status, l.createdAt.toISOString(),
    ]);
    return { headers, rows, total: leads.length };
  }
}
