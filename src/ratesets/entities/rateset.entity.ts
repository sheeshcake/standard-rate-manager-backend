import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { RatesetStatus, TransportMode } from '../../common/enums';
import { RatesetColumn } from './rateset-column.entity';
import { RateRow } from './rate-row.entity';

@Entity('ratesets')
export class Rateset {
  @ApiProperty({
    description: 'Unique identifier for the rateset',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    description: 'Name of the rateset',
    example: 'Q1 2025 Express Rates',
  })
  @Column({ name: 'name', nullable: false })
  name: string;

  @ApiProperty({
    description: 'Status of the rateset',
    enum: RatesetStatus,
    example: RatesetStatus.DRAFT,
  })
  @Column({
    name: 'status',
    type: 'enum',
    enum: RatesetStatus,
    default: RatesetStatus.DRAFT,
  })
  status: RatesetStatus;

  @ApiProperty({
    description: 'Transport mode for this rateset',
    enum: TransportMode,
    example: TransportMode.AIR,
  })
  @Column({
    name: 'mode',
    type: 'enum',
    enum: TransportMode,
    nullable: false,
  })
  mode: TransportMode;

  @ApiProperty({
    description: 'Date when rateset becomes effective',
    example: '2025-08-01',
  })
  @Column({ name: 'effective_from', type: 'date', nullable: false })
  effectiveFrom: Date;

  @ApiProperty({
    description: 'Date when rateset expires',
    example: '2026-08-01',
    required: false,
  })
  @Column({ name: 'effective_to', type: 'date', nullable: true })
  effectiveTo: Date | null;

  @ApiProperty({
    description: 'ID of user who created this rateset',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @Column({ name: 'created_by', type: 'uuid', nullable: false })
  createdBy: string;

  @ApiProperty({
    description: 'Date when the record was created',
    readOnly: true,
  })
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ApiProperty({
    description: 'Date when the record was last updated',
    readOnly: true,
  })
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToMany(() => RatesetColumn, (column) => column.rateset)
  columns: RatesetColumn[];

  @OneToMany(() => RateRow, (row) => row.rateset)
  rows: RateRow[];
}
