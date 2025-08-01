import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { AmendmentStatus } from '../../common/enums';
import { Rateset } from '../../ratesets/entities/rateset.entity';
import { RateRow } from '../../ratesets/entities/rate-row.entity';
import { AmendmentLog } from './amendment-log.entity';

@Entity('amendments')
export class Amendment {
  @ApiProperty({
    description: 'Unique identifier for the amendment',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    description: 'ID of the rateset this amendment belongs to',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @Column({ name: 'rateset_id', type: 'uuid', nullable: false })
  ratesetId: string;

  @ApiProperty({
    description: 'Status of the amendment',
    enum: AmendmentStatus,
    example: AmendmentStatus.DRAFT,
  })
  @Column({
    name: 'status',
    type: 'enum',
    enum: AmendmentStatus,
    default: AmendmentStatus.DRAFT,
  })
  status: AmendmentStatus;

  @ApiProperty({
    description: 'ID of user who created this amendment',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @Column({ name: 'created_by', type: 'uuid', nullable: false })
  createdBy: string;

  @ApiProperty({
    description: 'ID of user who approved this amendment',
    example: '123e4567-e89b-12d3-a456-426614174000',
    required: false,
  })
  @Column({ name: 'approved_by', type: 'uuid', nullable: true })
  approvedBy: string | null;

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

  @ManyToOne(() => Rateset, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'rateset_id' })
  rateset: Rateset;

  @OneToMany(() => RateRow, (row) => row.amendment)
  rows: RateRow[];

  @OneToMany(() => AmendmentLog, (log) => log.amendment)
  logs: AmendmentLog[];
}
