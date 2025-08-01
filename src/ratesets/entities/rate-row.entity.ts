import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Rateset } from './rateset.entity';
import { Amendment } from '../../amendments/entities/amendment.entity';

@Entity('rate_rows')
export class RateRow {
  @ApiProperty({
    description: 'Unique identifier for the rate row',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    description: 'ID of the rateset this row belongs to',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @Column({ name: 'rateset_id', type: 'uuid', nullable: false })
  ratesetId: string;

  @ApiProperty({
    description: 'JSON data for dynamic/optional fields',
    example: { customField1: 'value1', customField2: 123 },
  })
  @Column({ name: 'data_json', type: 'jsonb', nullable: true })
  dataJson: Record<string, any> | null;

  @ApiProperty({
    description: 'ID of the amendment this row belongs to',
    example: '123e4567-e89b-12d3-a456-426614174000',
    required: false,
  })
  @Column({ name: 'amendment_id', type: 'uuid', nullable: true })
  amendmentId: string | null;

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

  @ManyToOne(() => Rateset, (rateset) => rateset.rows, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'rateset_id' })
  rateset: Rateset;

  @ManyToOne(() => Amendment, (amendment) => amendment.rows, { nullable: true })
  @JoinColumn({ name: 'amendment_id' })
  amendment: Amendment | null;
}
