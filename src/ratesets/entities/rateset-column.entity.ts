import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { DataType } from '../../common/enums';
import { Rateset } from './rateset.entity';

@Entity('rateset_columns')
export class RatesetColumn {
  @ApiProperty({
    description: 'Unique identifier for the column',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    description: 'ID of the rateset this column belongs to',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @Column({ name: 'rateset_id', type: 'uuid', nullable: false })
  ratesetId: string;

  @ApiProperty({ description: 'Name of the column', example: 'origin_country' })
  @Column({ name: 'column_name', nullable: false })
  columnName: string;

  @ApiProperty({
    description: 'Data type of the column',
    enum: DataType,
    example: DataType.STRING,
  })
  @Column({
    name: 'data_type',
    type: 'enum',
    enum: DataType,
    nullable: false,
  })
  dataType: DataType;

  @ApiProperty({
    description: 'Whether this column is required',
    example: true,
  })
  @Column({ name: 'required', default: false })
  required: boolean;

  @ManyToOne(() => Rateset, (rateset) => rateset.columns, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'rateset_id' })
  rateset: Rateset;
}
