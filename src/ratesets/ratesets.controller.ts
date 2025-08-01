import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { RatesetsService } from './ratesets.service';
import { CreateRatesetDto } from './dto/create-rateset.dto';
import { UpdateRatesetDto } from './dto/update-rateset.dto';
import { CreateRatesetColumnDto } from './dto/create-rateset-column.dto';
import { Rateset } from './entities/rateset.entity';
import { RatesetColumn } from './entities/rateset-column.entity';

@ApiTags('ratesets')
@Controller('ratesets')
export class RatesetsController {
  constructor(private readonly ratesetsService: RatesetsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new rateset' })
  @ApiResponse({
    status: 201,
    description: 'The rateset has been successfully created.',
    type: Rateset,
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request. Invalid input data.',
  })
  create(@Body() createRatesetDto: CreateRatesetDto): Promise<Rateset> {
    return this.ratesetsService.create(createRatesetDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all ratesets' })
  @ApiResponse({
    status: 200,
    description: 'Return all ratesets.',
    type: [Rateset],
  })
  findAll(): Promise<Rateset[]> {
    return this.ratesetsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a rateset by id' })
  @ApiParam({
    name: 'id',
    description: 'Rateset UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 200,
    description: 'Return the rateset.',
    type: Rateset,
  })
  @ApiResponse({
    status: 404,
    description: 'Rateset not found.',
  })
  findOne(@Param('id', ParseUUIDPipe) id: string): Promise<Rateset> {
    return this.ratesetsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a rateset' })
  @ApiParam({
    name: 'id',
    description: 'Rateset UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 200,
    description: 'The rateset has been successfully updated.',
    type: Rateset,
  })
  @ApiResponse({
    status: 404,
    description: 'Rateset not found.',
  })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateRatesetDto: UpdateRatesetDto,
  ): Promise<Rateset> {
    return this.ratesetsService.update(id, updateRatesetDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a rateset' })
  @ApiParam({
    name: 'id',
    description: 'Rateset UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 200,
    description: 'The rateset has been successfully deleted.',
  })
  @ApiResponse({
    status: 404,
    description: 'Rateset not found.',
  })
  remove(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return this.ratesetsService.remove(id);
  }

  // Column management endpoints
  @Post(':id/columns')
  @ApiOperation({ summary: 'Add a column to a rateset' })
  @ApiParam({
    name: 'id',
    description: 'Rateset UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 201,
    description: 'The column has been successfully added.',
    type: RatesetColumn,
  })
  @ApiResponse({
    status: 404,
    description: 'Rateset not found.',
  })
  addColumn(
    @Body() createColumnDto: CreateRatesetColumnDto,
  ): Promise<RatesetColumn> {
    return this.ratesetsService.addColumn(createColumnDto);
  }

  @Get(':id/columns')
  @ApiOperation({ summary: 'Get all columns for a rateset' })
  @ApiParam({
    name: 'id',
    description: 'Rateset UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 200,
    description: 'Return all columns for the rateset.',
    type: [RatesetColumn],
  })
  @ApiResponse({
    status: 404,
    description: 'Rateset not found.',
  })
  getColumns(@Param('id', ParseUUIDPipe) id: string): Promise<RatesetColumn[]> {
    return this.ratesetsService.getColumns(id);
  }

  @Delete('columns/:columnId')
  @ApiOperation({ summary: 'Delete a column from a rateset' })
  @ApiParam({
    name: 'columnId',
    description: 'Column UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 200,
    description: 'The column has been successfully deleted.',
  })
  @ApiResponse({
    status: 404,
    description: 'Column not found.',
  })
  removeColumn(
    @Param('columnId', ParseUUIDPipe) columnId: string,
  ): Promise<void> {
    return this.ratesetsService.removeColumn(columnId);
  }
}
