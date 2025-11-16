import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Query,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/common/auth/jwt-auth.guard';
import { CreateVeTinhDto, EditVeTinhDto, SearchVeTinhDto } from 'src/common/dto/bhtnVeTinh';
import { VeTinhService } from 'src/service/bhtnVeTinh/vetinh.service';

@Controller('danhmuc/vetinh')
@ApiTags('Danh Muc - Ve Tinh')
@ApiBearerAuth()
export class VeTinhController {
  constructor(private readonly veTinhService: VeTinhService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Get all VeTinh' })
  async getAll(@Query() model: SearchVeTinhDto): Promise<any> {
    return await this.veTinhService.getAll(model);
  }

  @Get('by-id')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Get VeTinh by ID' })
  async getById(@Query('id') id: string): Promise<any> {
    return await this.veTinhService.getById(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Create new VeTinh' })
  async create(@Body() model: CreateVeTinhDto): Promise<any> {
    return await this.veTinhService.create(model);
  }

  @Put()
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Update VeTinh' })
  async update(@Query('id') id: string, @Body() model: EditVeTinhDto): Promise<any> {
    return await this.veTinhService.update(id, model);
  }

  @Delete()
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Delete VeTinh (soft delete)' })
  async delete(@Query('id') id: string): Promise<any> {
    return await this.veTinhService.delete(id);
  }
}
