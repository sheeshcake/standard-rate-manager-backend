import { IsNotEmpty, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { AmendmentStatus } from '../../common/enums';

export class CreateAmendmentDto {
  @ApiProperty({
    description: 'ID of the rateset this amendment belongs to',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsNotEmpty()
  @IsUUID()
  ratesetId: string;

  @ApiProperty({
    description: 'ID of user who created this amendment',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsNotEmpty()
  @IsUUID()
  createdBy: string;

  @ApiProperty({
    description: 'Status of the amendment',
    enum: AmendmentStatus,
    example: AmendmentStatus.DRAFT,
    required: false,
  })
  @IsOptional()
  @IsEnum(AmendmentStatus)
  status?: AmendmentStatus;
}
