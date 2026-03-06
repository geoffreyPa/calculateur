import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  UseGuards,
} from '@nestjs/common';
import { ClientsService } from './clients.service';
import { CreateClientDto, UpdateClientDto, UpdateClientBikesDto, UpdateClientServicesDto, UpdateClientAdvantagesDto } from './dto/client.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { Public } from '../../common/decorators/public.decorator';

@Controller()
@UseGuards(JwtAuthGuard)
export class ClientsController {
  constructor(private clientsService: ClientsService) {}

  // ── Public endpoints ────────────────────────────────────────────────
  @Public()
  @Get('clients/:slug/public-config')
  getPublicConfig(@Param('slug') slug: string) {
    return this.clientsService.getPublicConfig(slug);
  }

  @Public()
  @Get('clients/:slug/catalog')
  getCatalog(@Param('slug') slug: string) {
    return this.clientsService.getCatalog(slug);
  }

  @Public()
  @Get('clients/:slug/services')
  getServices(@Param('slug') slug: string) {
    return this.clientsService.getServices(slug);
  }

  // ── Admin endpoints ─────────────────────────────────────────────────
  @Get('admin/clients')
  findAll() {
    return this.clientsService.findAll();
  }

  @Post('admin/clients')
  create(@Body() dto: CreateClientDto) {
    return this.clientsService.create(dto);
  }

  @Get('admin/clients/:id')
  findOne(@Param('id') id: string) {
    return this.clientsService.findOne(id);
  }

  @Put('admin/clients/:id')
  update(@Param('id') id: string, @Body() dto: UpdateClientDto) {
    return this.clientsService.update(id, dto);
  }

  @Delete('admin/clients/:id')
  remove(@Param('id') id: string) {
    return this.clientsService.remove(id);
  }

  @Post('admin/clients/:id/duplicate')
  duplicate(@Param('id') id: string) {
    return this.clientsService.duplicate(id);
  }

  @Get('admin/clients/:id/config')
  getConfig(@Param('id') id: string) {
    return this.clientsService.getConfig(id);
  }

  @Put('admin/clients/:id/config')
  updateConfig(@Param('id') id: string, @Body() dto: Record<string, unknown>) {
    return this.clientsService.updateConfig(id, dto);
  }

  @Get('admin/clients/:id/bikes')
  getClientBikes(@Param('id') id: string) {
    return this.clientsService.getClientBikes(id);
  }

  @Put('admin/clients/:id/bikes')
  updateClientBikes(@Param('id') id: string, @Body() dto: UpdateClientBikesDto) {
    return this.clientsService.updateClientBikes(id, dto);
  }

  @Get('admin/clients/:id/services')
  getClientServices(@Param('id') id: string) {
    return this.clientsService.getClientServices(id);
  }

  @Put('admin/clients/:id/services')
  updateClientServices(@Param('id') id: string, @Body() dto: UpdateClientServicesDto) {
    return this.clientsService.updateClientServices(id, dto);
  }

  @Get('admin/clients/:id/advantages')
  getClientAdvantages(@Param('id') id: string) {
    return this.clientsService.getClientAdvantages(id);
  }

  @Put('admin/clients/:id/advantages')
  updateClientAdvantages(@Param('id') id: string, @Body() dto: UpdateClientAdvantagesDto) {
    return this.clientsService.updateClientAdvantages(id, dto);
  }
}
