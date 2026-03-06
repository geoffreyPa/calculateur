import { Controller, Get, Post, Put, Param, Body, Query, UseGuards } from '@nestjs/common';
import { CrmService } from './crm.service';
import { CreateLeadDto, UpdateLeadDto, CreateLeadInteractionDto } from './dto/lead.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { Public } from '../../common/decorators/public.decorator';

@Controller()
@UseGuards(JwtAuthGuard)
export class CrmController {
  constructor(private crmService: CrmService) {}

  @Public()
  @Post('leads')
  createLead(@Body() dto: CreateLeadDto) {
    return this.crmService.createLead(dto);
  }

  @Get('admin/leads')
  findAllLeads(@Query('clientId') clientId?: string) {
    return this.crmService.findAllLeads(clientId);
  }

  @Get('admin/leads/:id')
  findOneLead(@Param('id') id: string) {
    return this.crmService.findOneLead(id);
  }

  @Put('admin/leads/:id')
  updateLead(@Param('id') id: string, @Body() dto: UpdateLeadDto) {
    return this.crmService.updateLead(id, dto);
  }

  @Post('admin/leads/:id/interactions')
  addInteraction(@Param('id') id: string, @Body() dto: CreateLeadInteractionDto) {
    return this.crmService.addInteraction(id, dto);
  }

  @Post('admin/leads/export')
  exportLeads(@Query('clientId') clientId?: string) {
    return this.crmService.exportLeads(clientId);
  }
}
