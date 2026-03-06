import { Module } from '@nestjs/common';
import { ClientsController } from './clients.controller';
import { ClientsService } from './clients.service';
import { MemoryCacheService } from '../../common/cache/memory-cache.service';

@Module({
  controllers: [ClientsController],
  providers: [ClientsService, MemoryCacheService],
  exports: [ClientsService],
})
export class ClientsModule {}
