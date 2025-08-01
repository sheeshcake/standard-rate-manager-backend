import {
  IsNotEmpty,
  IsString,
  IsEnum,
  IsBoolean,
  IsOptional,
  IsUUID,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { DataType } from '../../common/enums';

export class CreateRatesetColumnDto {
  @ApiProperty({
    description: 'ID of the rateset this column belongs to',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsNotEmpty()
  @IsUUID()
  ratesetId: string;

  @ApiProperty({ description: 'Name of the column', example: 'origin_country' })
  @IsNotEmpty()
  @IsString()
  columnName: string;

  @ApiProperty({
    description: 'Data type of the column',
    enum: DataType,
    example: DataType.STRING,
  })
  @IsNotEmpty()
  @IsEnum(DataType)
  dataType: DataType;

  @ApiProperty({
    description: 'Whether this column is required',
    example: true,
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  required?: boolean;
}
