import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { BikesService } from './bikes.service';
import { CreateBikeDto, UpdateBikeDto, CreateBrandDto, CreateCategoryDto } from './dto/bike.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@Controller('admin')
@UseGuards(JwtAuthGuard)
export class BikesController {
  constructor(private bikesService: BikesService) {}

  @Get('bikes')
  findAll() { return this.bikesService.findAll(); }

  @Post('bikes')
  create(@Body() dto: CreateBikeDto) { return this.bikesService.create(dto); }

  @Put('bikes/:id')
  update(@Param('id') id: string, @Body() dto: UpdateBikeDto) {
    return this.bikesService.update(id, dto);
  }

  @Delete('bikes/:id')
  remove(@Param('id') id: string) { return this.bikesService.remove(id); }

  @Get('brands')
  findAllBrands() { return this.bikesService.findAllBrands(); }

  @Post('brands')
  createBrand(@Body() dto: CreateBrandDto) { return this.bikesService.createBrand(dto); }

  @Put('brands/:id')
  updateBrand(@Param('id') id: string, @Body() dto: CreateBrandDto) {
    return this.bikesService.updateBrand(id, dto);
  }

  @Delete('brands/:id')
  removeBrand(@Param('id') id: string) { return this.bikesService.removeBrand(id); }

  @Get('categories')
  findAllCategories() { return this.bikesService.findAllCategories(); }

  @Post('categories')
  createCategory(@Body() dto: CreateCategoryDto) { return this.bikesService.createCategory(dto); }

  @Put('categories/:id')
  updateCategory(@Param('id') id: string, @Body() dto: CreateCategoryDto) {
    return this.bikesService.updateCategory(id, dto);
  }

  @Delete('categories/:id')
  removeCategory(@Param('id') id: string) { return this.bikesService.removeCategory(id); }
}
