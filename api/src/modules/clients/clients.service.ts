import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { MemoryCacheService } from '../../common/cache/memory-cache.service';
import {
  CreateClientDto,
  UpdateClientDto,
  UpdateClientBikesDto,
  UpdateClientServicesDto,
  UpdateClientAdvantagesDto,
} from './dto/client.dto';

@Injectable()
export class ClientsService {
  constructor(
    private prisma: PrismaService,
    private cache: MemoryCacheService,
  ) {}

  async findAll() {
    return this.prisma.client.findMany({
      orderBy: [{ isDefault: 'desc' }, { createdAt: 'asc' }],
      include: {
        _count: { select: { leads: true, clientBikes: true } },
      },
    });
  }

  async findOne(id: string) {
    const client = await this.prisma.client.findUnique({
      where: { id },
      include: {
        calculatorConfig: true,
        clientAdvantages: { orderBy: { sortOrder: 'asc' } },
      },
    });
    if (!client) throw new NotFoundException('Client not found');
    return client;
  }

  async getPublicConfig(slug: string) {
    const cacheKey = `client:config:${slug}`;
    const cached = this.cache.get(cacheKey);
    if (cached) return cached;

    const client = await this.prisma.client.findUnique({
      where: { slug, isActive: true },
      include: {
        calculatorConfig: true,
        clientAdvantages: { orderBy: { sortOrder: 'asc' } },
      },
    });

    if (!client) throw new NotFoundException('Client not found');

    const config = {
      id: client.id,
      name: client.name,
      slug: client.slug,
      isDefault: client.isDefault,
      logoUrl: client.logoUrl,
      faviconUrl: client.faviconUrl,
      primaryColor: client.primaryColor,
      secondaryColor: client.secondaryColor,
      accentColor: client.accentColor,
      backgroundColor: client.backgroundColor,
      fontFamily: client.fontFamily,
      borderRadius: client.borderRadius,
      customCSS: client.customCSS,
      headerTitle: client.headerTitle,
      headerSubtitle: client.headerSubtitle,
      catalogTitle: client.catalogTitle,
      welcomeMessage: client.welcomeMessage,
      footerText: client.footerText,
      showCatalog: client.showCatalog,
      showAdvantages: client.showAdvantages,
      showComparison: client.showComparison,
      showPoweredBy: client.showPoweredBy,
      showPdfExport: client.showPdfExport,
      showContactForm: client.showContactForm,
      allowEmbed: client.allowEmbed,
      allowedDomains: client.allowedDomains,
      advantages: client.clientAdvantages,
      calculatorConfig: client.calculatorConfig,
    };

    this.cache.set(cacheKey, config);
    return config;
  }

  async getCatalog(slug: string) {
    const cacheKey = `client:catalog:${slug}`;
    const cached = this.cache.get(cacheKey);
    if (cached) return cached;

    const client = await this.prisma.client.findUnique({ where: { slug } });
    if (!client) throw new NotFoundException('Client not found');

    const clientBikes = await this.prisma.clientBike.findMany({
      where: { clientId: client.id },
      include: {
        bike: {
          include: { brand: true, category: true },
        },
      },
      orderBy: [{ isFeatured: 'desc' }, { sortOrder: 'asc' }],
    });

    const catalog = clientBikes
      .filter((cb) => cb.bike.isActive)
      .map((cb) => ({
        ...cb.bike,
        customPrice: cb.customPrice,
        isFeatured: cb.isFeatured,
        displayPrice: cb.customPrice ?? cb.bike.priceTTC,
      }));

    this.cache.set(cacheKey, catalog, 2 * 60 * 1000); // 2 min cache
    return catalog;
  }

  async getServices(slug: string) {
    const client = await this.prisma.client.findUnique({ where: { slug } });
    if (!client) throw new NotFoundException('Client not found');

    return this.prisma.clientService.findMany({
      where: { clientId: client.id, isEnabled: true },
      include: { service: true },
      orderBy: { service: { sortOrder: 'asc' } },
    });
  }

  async create(dto: CreateClientDto) {
    const existing = await this.prisma.client.findUnique({ where: { slug: dto.slug } });
    if (existing) throw new ConflictException('Slug already exists');

    const client = await this.prisma.client.create({ data: dto });

    // Create default calculator config
    await this.prisma.calculatorConfig.create({ data: { clientId: client.id } });

    return client;
  }

  async update(id: string, dto: UpdateClientDto) {
    await this.findOne(id);
    const client = await this.prisma.client.update({ where: { id }, data: dto });
    this.cache.deleteByPrefix(`client:`);
    return client;
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.client.delete({ where: { id } });
    this.cache.deleteByPrefix(`client:`);
    return { message: 'Client deleted' };
  }

  async duplicate(id: string) {
    const client = await this.findOne(id);
    const newSlug = `${client.slug}-copy-${Date.now()}`;

    const { id: _id, createdAt: _ca, updatedAt: _ua, calculatorConfig: _cc, ...clientData } = client as typeof client & { calculatorConfig: unknown };

    const newClient = await this.prisma.client.create({
      data: {
        ...(clientData as object),
        slug: newSlug,
        name: `${client.name} (copie)`,
        isDefault: false,
      },
    });

    if (client.calculatorConfig) {
      const { id: _cid, clientId: _ccid, createdAt: _cca, updatedAt: _cua, ...configData } = client.calculatorConfig;
      await this.prisma.calculatorConfig.create({
        data: {
          ...configData,
          clientId: newClient.id,
        },
      });
    }

    return newClient;
  }

  async getConfig(id: string) {
    const config = await this.prisma.calculatorConfig.findUnique({ where: { clientId: id } });
    if (!config) throw new NotFoundException('Config not found');
    return config;
  }

  async updateConfig(id: string, dto: Record<string, unknown>) {
    const config = await this.prisma.calculatorConfig.upsert({
      where: { clientId: id },
      update: dto,
      create: { clientId: id, ...dto },
    });
    this.cache.deleteByPrefix(`client:`);
    return config;
  }

  async getClientBikes(id: string) {
    return this.prisma.clientBike.findMany({
      where: { clientId: id },
      include: { bike: { include: { brand: true, category: true } } },
      orderBy: [{ isFeatured: 'desc' }, { sortOrder: 'asc' }],
    });
  }

  async updateClientBikes(id: string, dto: UpdateClientBikesDto) {
    await this.prisma.clientBike.deleteMany({ where: { clientId: id } });
    if (dto.bikes.length > 0) {
      await this.prisma.clientBike.createMany({
        data: dto.bikes.map((b) => ({
          clientId: id,
          bikeId: b.bikeId,
          customPrice: b.customPrice,
          isFeatured: b.isFeatured ?? false,
          sortOrder: b.sortOrder ?? 0,
        })),
      });
    }
    this.cache.deleteByPrefix(`client:`);
    return this.getClientBikes(id);
  }

  async getClientServices(id: string) {
    return this.prisma.clientService.findMany({
      where: { clientId: id },
      include: { service: true },
      orderBy: { service: { sortOrder: 'asc' } },
    });
  }

  async updateClientServices(id: string, dto: UpdateClientServicesDto) {
    await this.prisma.clientService.deleteMany({ where: { clientId: id } });
    if (dto.services.length > 0) {
      await this.prisma.clientService.createMany({
        data: dto.services.map((s) => ({
          clientId: id,
          serviceId: s.serviceId,
          isEnabled: s.isEnabled ?? true,
          isPreSelected: s.isPreSelected ?? false,
          customPrice: s.customPrice,
        })),
      });
    }
    this.cache.deleteByPrefix(`client:`);
    return this.getClientServices(id);
  }

  async getClientAdvantages(id: string) {
    return this.prisma.clientAdvantage.findMany({
      where: { clientId: id },
      orderBy: { sortOrder: 'asc' },
    });
  }

  async updateClientAdvantages(id: string, dto: UpdateClientAdvantagesDto) {
    await this.prisma.clientAdvantage.deleteMany({ where: { clientId: id } });
    if (dto.advantages.length > 0) {
      await this.prisma.clientAdvantage.createMany({
        data: dto.advantages.map((a, i) => ({
          clientId: id,
          title: a.title,
          description: a.description,
          icon: a.icon,
          sortOrder: a.sortOrder ?? i,
        })),
      });
    }
    this.cache.deleteByPrefix(`client:`);
    return this.getClientAdvantages(id);
  }
}
