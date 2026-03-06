import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateBikeDto, UpdateBikeDto, CreateBrandDto, CreateCategoryDto } from './dto/bike.dto';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

@Injectable()
export class BikesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.bike.findMany({
      include: { brand: true, category: true },
      orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
    });
  }

  async findOne(id: string) {
    const bike = await this.prisma.bike.findUnique({
      where: { id },
      include: { brand: true, category: true },
    });
    if (!bike) throw new NotFoundException('Bike not found');
    return bike;
  }

  async create(dto: CreateBikeDto) {
    const slug = dto.slug ?? slugify(dto.name);
    const existing = await this.prisma.bike.findUnique({ where: { slug } });
    if (existing) throw new ConflictException('Slug already exists');
    return this.prisma.bike.create({
      data: { ...dto, slug },
      include: { brand: true, category: true },
    });
  }

  async update(id: string, dto: UpdateBikeDto) {
    await this.findOne(id);
    return this.prisma.bike.update({
      where: { id },
      data: dto,
      include: { brand: true, category: true },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.bike.delete({ where: { id } });
    return { message: 'Bike deleted' };
  }

  // ── Brands ──────────────────────────────────────────────────────────
  async findAllBrands() {
    return this.prisma.bikeBrand.findMany({ orderBy: { sortOrder: 'asc' } });
  }

  async createBrand(dto: CreateBrandDto) {
    const existing = await this.prisma.bikeBrand.findUnique({ where: { name: dto.name } });
    if (existing) throw new ConflictException('Brand already exists');
    return this.prisma.bikeBrand.create({ data: dto });
  }

  async updateBrand(id: string, dto: CreateBrandDto) {
    return this.prisma.bikeBrand.update({ where: { id }, data: dto });
  }

  async removeBrand(id: string) {
    await this.prisma.bikeBrand.delete({ where: { id } });
    return { message: 'Brand deleted' };
  }

  // ── Categories ──────────────────────────────────────────────────────
  async findAllCategories() {
    return this.prisma.bikeCategory.findMany({ orderBy: { sortOrder: 'asc' } });
  }

  async createCategory(dto: CreateCategoryDto) {
    const slug = dto.slug ?? slugify(dto.name);
    const existing = await this.prisma.bikeCategory.findUnique({ where: { slug } });
    if (existing) throw new ConflictException('Category slug already exists');
    return this.prisma.bikeCategory.create({ data: { ...dto, slug } });
  }

  async updateCategory(id: string, dto: CreateCategoryDto) {
    return this.prisma.bikeCategory.update({ where: { id }, data: dto });
  }

  async removeCategory(id: string) {
    await this.prisma.bikeCategory.delete({ where: { id } });
    return { message: 'Category deleted' };
  }
}
