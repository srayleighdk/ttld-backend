import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
// import { AuthGuard } from '@nestjs/passport';
import { ChinhSachLuongService } from 'src/service/chinh-sach-luong.service';
import { TblDmChinhsachLuong } from 'src/entity/sql/TblDmChinhSachLuong.entity';
import {
  CreateChinhSachLuongDto,
  EditChinhSachLuongDto,
  // ExportChinhSachLuongIdDto,
  GetChinhSachLuongDto,
} from 'src/common/dto/chinh-sach-luong.dto';
// import { PaginationResponseDto } from 'src/common/dto/common.dto';
import { JwtAuthGuard } from 'src/common/auth/jwt-auth.guard';

@ApiTags('Chinh sach luong')
@ApiBearerAuth()
@Controller('chinh-sach-luong')
// @UseGuards(AuthGuard('jwt'))
export class ChinhSachLuongController {
  constructor(private readonly service: ChinhSachLuongService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Create new chinh sach luong' })
  @ApiResponse({ status: 201, type: TblDmChinhsachLuong })
  async create(
    @Body() dto: CreateChinhSachLuongDto,
  ): Promise<TblDmChinhsachLuong> {
    return await this.service.create(dto);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get all chinh sach luong' })
  @ApiResponse({ status: 200 })
  async findAll(
    @Query() dto: GetChinhSachLuongDto,
  ): Promise<ListResponse<TblDmChinhsachLuong>> {
    return await this.service.findAll(dto);
  }

  // @Get(':id')
  // @ApiOperation({ summary: 'Get chinh sach luong by id' })
  // @ApiResponse({ status: 200, type: TblDmChinhsachLuong })
  // async findOne(@Param('id') id: number): Promise<TblDmChinhsachLuong> {
  //   return await this.service.findOne(id);
  // }

  @Put('')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Update chinh sach luong' })
  @ApiResponse({ status: 200, type: TblDmChinhsachLuong })
  async update(
    @Query('id') id: number,
    @Body() dto: EditChinhSachLuongDto,
  ): Promise<TblDmChinhsachLuong> {
    return await this.service.update(id, dto);
  }

  @Delete('')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Delete chinh sach luong' })
  @ApiResponse({ status: 200, type: Boolean })
  async delete(@Query('id') id: number): Promise<boolean> {
    console.log(id);
    return await this.service.delete(id);
  }

  // @Post('export')
  // @ApiOperation({ summary: 'Export chinh sach luong by id' })
  // @ApiResponse({ status: 200, type: TblDmChinhsachLuong })
  // async export(
  //   @Body() dto: ExportChinhSachLuongIdDto,
  // ): Promise<TblDmChinhsachLuong> {
  //   return await this.service.exportById(dto.Id);
  // }
}

export interface ListResponse<T> {
  total: number;
  data: T[];
}
