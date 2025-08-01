import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rateset } from './entities/rateset.entity';
import { RatesetColumn } from './entities/rateset-column.entity';
import { CreateRatesetDto } from './dto/create-rateset.dto';
import { UpdateRatesetDto } from './dto/update-rateset.dto';
import { CreateRatesetColumnDto } from './dto/create-rateset-column.dto';

@Injectable()
export class RatesetsService {
  constructor(
    @InjectRepository(Rateset)
    private ratesetRepository: Repository<Rateset>,
    @InjectRepository(RatesetColumn)
    private ratesetColumnRepository: Repository<RatesetColumn>,
  ) {}

  async create(createRatesetDto: CreateRatesetDto): Promise<Rateset> {
    const rateset = this.ratesetRepository.create({
      ...createRatesetDto,
      effectiveFrom: new Date(createRatesetDto.effectiveFrom),
      effectiveTo: createRatesetDto.effectiveTo
        ? new Date(createRatesetDto.effectiveTo)
        : null,
    });
    return this.ratesetRepository.save(rateset);
  }

  async findAll(): Promise<Rateset[]> {
    return this.ratesetRepository.find({
      relations: ['columns', 'rows'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Rateset> {
    const rateset = await this.ratesetRepository.findOne({
      where: { id },
      relations: ['columns', 'rows'],
    });

    if (!rateset) {
      throw new NotFoundException(`Rateset with ID ${id} not found`);
    }

    return rateset;
  }

  async update(
    id: string,
    updateRatesetDto: UpdateRatesetDto,
  ): Promise<Rateset> {
    const rateset = await this.findOne(id);

    // Apply updates manually to handle date conversion
    if (updateRatesetDto.name !== undefined) {
      rateset.name = updateRatesetDto.name;
    }
    if (updateRatesetDto.mode !== undefined) {
      rateset.mode = updateRatesetDto.mode;
    }
    if (updateRatesetDto.status !== undefined) {
      rateset.status = updateRatesetDto.status;
    }
    if (updateRatesetDto.createdBy !== undefined) {
      rateset.createdBy = updateRatesetDto.createdBy;
    }
    if (updateRatesetDto.effectiveFrom !== undefined) {
      rateset.effectiveFrom = new Date(updateRatesetDto.effectiveFrom);
    }
    if (updateRatesetDto.effectiveTo !== undefined) {
      rateset.effectiveTo = new Date(updateRatesetDto.effectiveTo);
    }

    return this.ratesetRepository.save(rateset);
  }

  async remove(id: string): Promise<void> {
    const rateset = await this.findOne(id);
    await this.ratesetRepository.remove(rateset);
  }

  // Column management methods
  async addColumn(
    createColumnDto: CreateRatesetColumnDto,
  ): Promise<RatesetColumn> {
    // Verify rateset exists
    await this.findOne(createColumnDto.ratesetId);

    const column = this.ratesetColumnRepository.create(createColumnDto);
    return this.ratesetColumnRepository.save(column);
  }

  async getColumns(ratesetId: string): Promise<RatesetColumn[]> {
    // Verify rateset exists
    await this.findOne(ratesetId);

    return this.ratesetColumnRepository.find({
      where: { ratesetId },
      order: { columnName: 'ASC' },
    });
  }

  async removeColumn(columnId: string): Promise<void> {
    const column = await this.ratesetColumnRepository.findOne({
      where: { id: columnId },
    });

    if (!column) {
      throw new NotFoundException(`Column with ID ${columnId} not found`);
    }

    await this.ratesetColumnRepository.remove(column);
  }
}
