import {
  IsNotEmpty,
  IsString,
  IsEnum,
  IsDateString,
  IsOptional,
  IsUUID,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { RatesetStatus, TransportMode } from '../../common/enums';

export class CreateRatesetDto {
  @ApiProperty({
    description: 'Name of the rateset',
    example: 'Q1 2025 Express Rates',
  })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Transport mode for this rateset',
    enum: TransportMode,
    example: TransportMode.AIR,
  })
  @IsNotEmpty()
  @IsEnum(TransportMode)
  mode: TransportMode;

  @ApiProperty({
    description: 'Date when rateset becomes effective (ISO 8601)',
    example: '2025-08-01',
  })
  @IsNotEmpty()
  @IsDateString()
  effectiveFrom: string;

  @ApiProperty({
    description: 'Date when rateset expires (ISO 8601)',
    example: '2026-08-01',
    required: false,
  })
  @IsOptional()
  @IsDateString()
  effectiveTo?: string;

  @ApiProperty({
    description: 'ID of user who created this rateset',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsNotEmpty()
  @IsUUID()
  createdBy: string;

  @ApiProperty({
    description: 'Status of the rateset',
    enum: RatesetStatus,
    example: RatesetStatus.DRAFT,
    required: false,
  })
  @IsOptional()
  @IsEnum(RatesetStatus)
  status?: RatesetStatus;
}
