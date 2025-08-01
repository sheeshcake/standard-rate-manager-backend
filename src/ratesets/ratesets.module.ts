import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RatesetsService } from './ratesets.service';
import { RatesetsController } from './ratesets.controller';
import { Rateset } from './entities/rateset.entity';
import { RatesetColumn } from './entities/rateset-column.entity';
import { RateRow } from './entities/rate-row.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Rateset, RatesetColumn, RateRow])],
  controllers: [RatesetsController],
  providers: [RatesetsService],
  exports: [RatesetsService],
})
export class RatesetsModule {}
