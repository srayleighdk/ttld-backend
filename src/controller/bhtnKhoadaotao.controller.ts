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
  Param,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/common/auth/jwt-auth.guard';
import { BhtnKhoadaotaoService } from 'src/service/bhtnKhoadaotao.service';
import {
  GetBhtnKhoadaotaoDto,
  CreateBhtnKhoadaotaoDto,
  UpdateBhtnKhoadaotaoDto,
} from 'src/common/dto/bhtnKhoadaotao.dto';

@ApiTags('BHTN Khóa đào tạo')
@Controller('bhtn-khoadaotao')
@ApiBearerAuth()
export class BhtnKhoadaotaoController {
  constructor(
    private readonly bhtnKhoadaotaoService: BhtnKhoadaotaoService,
  ) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Lấy danh sách khóa đào tạo BHTN' })
  async getBhtnKhoadaotaoList(
    @Query() query: GetBhtnKhoadaotaoDto,
  ): Promise<any> {
    return await this.bhtnKhoadaotaoService.getBhtnKhoadaotaoList(query);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Lấy thông tin khóa đào tạo BHTN theo ID' })
  async getBhtnKhoadaotaoById(@Param('id') id: number): Promise<any> {
    return await this.bhtnKhoadaotaoService.getBhtnKhoadaotaoById(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Tạo khóa đào tạo BHTN mới' })
  async createBhtnKhoadaotao(
    @Body() body: CreateBhtnKhoadaotaoDto,
  ): Promise<any> {
    return await this.bhtnKhoadaotaoService.createBhtnKhoadaotao(body);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Cập nhật khóa đào tạo BHTN' })
  async updateBhtnKhoadaotao(
    @Param('id') id: number,
    @Body() body: UpdateBhtnKhoadaotaoDto,
  ): Promise<any> {
    return await this.bhtnKhoadaotaoService.updateBhtnKhoadaotao(id, body);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Xóa khóa đào tạo BHTN' })
  async deleteBhtnKhoadaotao(@Param('id') id: number): Promise<any> {
    return await this.bhtnKhoadaotaoService.deleteBhtnKhoadaotao(id);
  }
}
