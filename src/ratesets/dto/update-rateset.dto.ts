import { PartialType } from '@nestjs/mapped-types';
import { CreateRatesetDto } from './create-rateset.dto';

export class UpdateRatesetDto extends PartialType(CreateRatesetDto) {}
