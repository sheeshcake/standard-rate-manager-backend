import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Amendment } from './entities/amendment.entity';
import { CreateAmendmentDto } from './dto/create-amendment.dto';
import { UpdateAmendmentDto } from './dto/update-amendment.dto';

@Injectable()
export class AmendmentsService {
  constructor(
    @InjectRepository(Amendment)
    private amendmentRepository: Repository<Amendment>,
  ) {}

  async create(createAmendmentDto: CreateAmendmentDto): Promise<Amendment> {
    const amendment = this.amendmentRepository.create(createAmendmentDto);
    return this.amendmentRepository.save(amendment);
  }

  async findAll(): Promise<Amendment[]> {
    return this.amendmentRepository.find({
      relations: ['rateset', 'rows', 'logs'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Amendment> {
    const amendment = await this.amendmentRepository.findOne({
      where: { id },
      relations: ['rateset', 'rows', 'logs'],
    });

    if (!amendment) {
      throw new NotFoundException(`Amendment with ID ${id} not found`);
    }

    return amendment;
  }

  async update(
    id: string,
    updateAmendmentDto: UpdateAmendmentDto,
  ): Promise<Amendment> {
    const amendment = await this.findOne(id);
    Object.assign(amendment, updateAmendmentDto);
    return this.amendmentRepository.save(amendment);
  }

  async remove(id: string): Promise<void> {
    const amendment = await this.findOne(id);
    await this.amendmentRepository.remove(amendment);
  }

  async findByRateset(ratesetId: string): Promise<Amendment[]> {
    return this.amendmentRepository.find({
      where: { ratesetId },
      relations: ['rows', 'logs'],
      order: { createdAt: 'DESC' },
    });
  }
}
