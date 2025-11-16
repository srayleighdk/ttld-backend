import {
  Body,
  Controller,
  Delete,
  Get,
  HttpException,
  HttpStatus,
  Post,
  Put,
  Query,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Request } from 'express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { JwtAuthGuard } from 'src/common/auth/jwt-auth.guard';
import {
  CreateMau04TTLDDto,
  EditBangtinnoiboCVLDto,
  EditBangtinTinhDto,
  EditBangtinTinhListDto,
  EditCauhinhBangtinTinhDto,
  EditChitieuKTXHDto,
  EditCocaudansoDto,
  EditDubaoLLLDDto,
  EditDulieudansoB10Dto,
  EditDulieudansoB1Dto,
  EditDulieudansoB2Dto,
  EditDulieudansoB3Dto,
  EditDulieudansoB4Dto,
  EditDulieudansoB5Dto,
  EditDulieudansoB8Dto,
  EditDulieudansoB9Dto,
  EditMau04TTLDChitietDto,
  EditTysuatsinhTFRDto,
  getBangtinTinhChitietDto,
  getBangtinTinhDto,
  getCauhinhBangtinTinhDto,
  getDulieuDansoDto,
  getDulieuKTXHDto,
  getM04TTLDDto,
  PrmChitieuKTXHDto,
  PrmCocaudansoDto,
  PrmDubaoLLLDDto,
  PrmDulieudansoB10Dto,
  PrmDulieudansoB1Dto,
  PrmDulieudansoB2Dto,
  PrmDulieudansoB3Dto,
  PrmDulieudansoB4Dto,
  PrmDulieudansoB5Dto,
  PrmDulieudansoB8Dto,
  PrmDulieudansoB9Dto,
  PrmMau04TTLDChitietDto,
  PrmTysuatsinhTFRDto,
} from 'src/common/dto/bangtin.dto';
import { EditDmNDaotaoNgheDto } from 'src/common/dto/danhMuc.dto';
import { filterStringFields } from 'src/common/utils';
import { BangtinTTLDService } from 'src/service/bangtin.service';

@ApiTags('Bang tin TTLD')
@ApiBearerAuth()
@Controller('bangtin')
export class BangtinTTLDController {
  constructor(private readonly service: BangtinTTLDService) {}

  @Get('noi-bo')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Bang tin noi bo CVL ' })
  @ApiResponse({ status: 200 })
  async gettmpBantinCVL(): Promise<any> {
    return await this.service.gettmpBantinCVL();
  }

  @Put('noi-bo')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Bang tin noi bo CVL' })
  async editBangtinnoiboCVL(
    @Query('id') id: number,
    @Body() model: EditBangtinnoiboCVLDto,
  ): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.service.editBangtinnoiboCVL(id, filteredModel);
  }

  @Delete('noi-bo')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Bang tin noi bo CVL' })
  async deleteBangtinnoiboCVL(@Query('id') id: number): Promise<any> {
    return await this.service.deleteBangtinnoiboCVL(id);
  }

  @Get('cauhinh-ttld-tinh')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Cau hinh Bang tin DVVL tinh ' })
  @ApiResponse({ status: 200 })
  async getCauhinhBantinDvvl(
    @Query() model: getCauhinhBangtinTinhDto,
  ): Promise<any> {
    return await this.service.getCauhinhBantinDvvl(model);
  }

  @Put('cauhinh-ttld-tinh')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Cau hinh Bang tin DVVL tinh' })
  async editCauhinhBantinDvvl(
    @Query('id') id: string,
    @Body() model: EditCauhinhBangtinTinhDto,
  ): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.service.editCauhinhBantinDvvl(id, filteredModel);
  }

  @Get('ttld-tinh-menu')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Bang tin DVVL tinh menu' })
  @ApiResponse({ status: 200 })
  async getTtldBantinDvvlMenu(): Promise<any> {
    return await this.service.getTtldBantinDvvlMenu();
  }

  @Get('ttld-tinh-list')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Bang tin DVVL tinh list' })
  @ApiResponse({ status: 200 })
  async getTtldBantinDvvlDanhsach(
    @Query() model: getBangtinTinhDto,
  ): Promise<any> {
    return await this.service.getTtldBantinDvvlDanhsach(model);
  }

  // @Put('ttld-tinh-list')
  // @UseGuards(JwtAuthGuard)
  // @UsePipes(new ValidationPipe({ transform: true }))
  // @ApiOperation({ summary: 'Sửa Bang tin DVVL tinh' })
  // async editTtldBantinDvvlDanhsach(
  //   @Query('id') id: string,
  //   @Body() model: EditBangtinTinhListDto,
  // ): Promise<any> {
  //   const filteredModel = filterStringFields(model);
  //   return await this.service.editTtldBantinDvvlDanhsach(id, filteredModel);
  // }

  @Put('ttld-tinh-list')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './public/bantin', // Folder to store images
        filename: (req, file, cb) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          cb(null, `uv-${uniqueSuffix}${ext}`);
        },
      }),
      fileFilter: (req, file, cb) => {
        if (!file.mimetype.match(/\/(jpg|jpeg|png)$/)) {
          return cb(
            new HttpException(
              'Only .jpg, .jpeg, .png files are allowed!',
              HttpStatus.BAD_REQUEST,
            ),
            false,
          );
        }
        cb(null, true);
      },
    }),
  )
  @ApiOperation({ summary: 'Update bản tin TTLD tỉnh' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: { type: 'string', format: 'binary' },
        body: { type: 'object' }, // Ensure the request contains a JSON object
      },
    },
  })
  async updateUVImage(
    @Query('id') id: string,
    @UploadedFile() file: Express.Multer.File,
    @Req() req: Request,
    @Body() body: EditBangtinTinhListDto,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const imagePath = file ? `/public/bantin/${file.filename}` : null;
    return await this.service.editTtldBantinDvvlDanhsach(
      id,
      imagePath,
      body,
      Author,
    );
  }

  @Get('ttld-tinh')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Bang tin DVVL tinh chi tiet' })
  @ApiResponse({ status: 200 })
  async getTtldBantinDvvlChitiet(
    @Query() model: getBangtinTinhChitietDto,
  ): Promise<any> {
    return await this.service.getTtldBantinDvvlChitiet(model);
  }

  @Put('ttld-tinh')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Bang tin DVVL tinh chi tiet' })
  async editTtldBantinDvvlChitiet(
    @Query('id') id: string,
    @Body() model: EditBangtinTinhDto,
  ): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.service.editTtldBantinDvvlChitiet(id, filteredModel);
  }

  // @Delete('ttld-tinh')
  // @UseGuards(JwtAuthGuard)
  // @UsePipes(new ValidationPipe({ transform: true }))
  // @ApiOperation({ summary: 'Xoá Bang tin DVVL tinh' })
  // async deleteTtldBantinDvvlChitiet(@Query('id') id: string): Promise<any> {
  //   return await this.service.deleteTtldBantinDvvlChitiet(id);
  // }

  @Get('danso-cocau')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: '1. Cơ cấu dân số địa phương (*)' })
  @ApiResponse({ status: 200 })
  async getCocaudanso(@Query() model: getDulieuDansoDto): Promise<any> {
    return await this.service.getCocaudanso(model);
  }

  @Put('danso-cocau')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 1. Cơ cấu dân số địa phương (*)' })
  async editCocaudanso(
    @Query() id: PrmCocaudansoDto,
    @Body() model: EditCocaudansoDto,
  ): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.service.editCocaudanso(id, filteredModel);
  }

  @Get('danso-ktxh')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: '2. Chỉ tiêu KTXH địa phương (*)',
    description: 'idNhom = 1 là tab 1,idNhom == 2 là tab 2',
  })
  @ApiResponse({ status: 200 })
  async getChitieuKTXH(@Query() model: getDulieuKTXHDto): Promise<any> {
    return await this.service.getChitieuKTXH(model);
  }

  @Put('danso-ktxh')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 2. Chỉ tiêu KTXH địa phương (*)' })
  async editChitieuKTXH(
    @Query() id: PrmChitieuKTXHDto,
    @Body() model: EditChitieuKTXHDto,
  ): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.service.editChitieuKTXH(id, filteredModel);
  }

  @Get('danso-bangb1')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: '3. Bảng số liệu điều tra dân số (B1*)' })
  @ApiResponse({ status: 200 })
  async getDulieudansoB1(@Query() model: getDulieuDansoDto): Promise<any> {
    return await this.service.getDulieudansoB1(model);
  }

  @Put('danso-bangb1')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 3. Bảng số liệu điều tra dân số (B1*)' })
  async editDulieudansoB1(
    @Query() query: PrmDulieudansoB1Dto,
    @Body() model: EditDulieudansoB1Dto,
  ): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.service.editDulieudansoB1(query, filteredModel);
  }

  @Get('danso-bangb2')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: '4. Bảng số liệu dân số theo năm (B2*)' })
  @ApiResponse({ status: 200 })
  async getDulieudansoB2(@Query() model: getDulieuDansoDto): Promise<any> {
    return await this.service.getDulieudansoB2(model);
  }

  @Put('danso-bangb2')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 4. Bảng số liệu dân số theo năm (B2*)' })
  async editDulieudansoB2(
    @Query() query: PrmDulieudansoB2Dto,
    @Body() model: EditDulieudansoB2Dto,
  ): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.service.editDulieudansoB2(query, filteredModel);
  }

  @Get('danso-bangb3')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: '5. Bảng số liệu điều chỉnh trong kì (B3)' })
  @ApiResponse({ status: 200 })
  async getDulieudansoB3(@Query() model: getDulieuDansoDto): Promise<any> {
    return await this.service.getDulieudansoB3(model);
  }

  @Put('danso-bangb3')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 5. Bảng số liệu điều chỉnh trong kì (B3)' })
  async editDulieudansoB3(
    @Query() query: PrmDulieudansoB3Dto,
    @Body() model: EditDulieudansoB3Dto,
  ): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.service.editDulieudansoB3(query, filteredModel);
  }

  @Get('danso-bangb4')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: '6. Bảng sống rút gọn của dân số (B4)' })
  @ApiResponse({ status: 200 })
  async getDulieudansoB4(@Query() model: getDulieuDansoDto): Promise<any> {
    return await this.service.getDulieudansoB4(model);
  }

  @Put('danso-bangb4')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 6. Bảng sống rút gọn của dân số (B4)' })
  async editDulieudansoB4(
    @Query() query: PrmDulieudansoB4Dto,
    @Body() model: EditDulieudansoB4Dto,
  ): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.service.editDulieudansoB4(query, filteredModel);
  }

  @Get('danso-bangb8')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: '7. Số trẻ mới sinh trong kỳ (B8*)' })
  @ApiResponse({ status: 200 })
  async getDulieudansoB8(@Query() model: getDulieuDansoDto): Promise<any> {
    return await this.service.getDulieudansoB8(model);
  }

  @Put('danso-bangb8')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 7. Số trẻ mới sinh trong kỳ (B8*)' })
  async editDulieudansoB8(
    @Query() query: PrmDulieudansoB8Dto,
    @Body() model: EditDulieudansoB8Dto,
  ): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.service.editDulieudansoB8(query, filteredModel);
  }

  @Get('danso-sinh')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: '8. Tổng tỷ suất sinh (TFR*)' })
  @ApiResponse({ status: 200 })
  async getTysuatsinhTFR(@Query() model: getDulieuDansoDto): Promise<any> {
    return await this.service.getTysuatsinhTFR(model);
  }

  @Put('danso-sinh')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 8. Tổng tỷ suất sinh (TFR*)' })
  async editTysuatsinhTFR(
    @Query() query: PrmTysuatsinhTFRDto,
    @Body() model: EditTysuatsinhTFRDto,
  ): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.service.editTysuatsinhTFR(query, filteredModel);
  }

  @Get('danso-bangb5')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: '9. Dự báo dân số theo giới tính (B5)' })
  @ApiResponse({ status: 200 })
  async getDulieudansoB5(@Query() model: getDulieuDansoDto): Promise<any> {
    return await this.service.getDulieudansoB5(model);
  }

  @Put('danso-bangb5')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 9. Dự báo dân số theo giới tính (B5)' })
  async editDulieudansoB5(
    @Query() query: PrmDulieudansoB5Dto,
    @Body() model: EditDulieudansoB5Dto,
  ): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.service.editDulieudansoB5(query, filteredModel);
  }

  @Get('danso-bangb10')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: '10. Tỉ suất nhập cư di cư (B10*)' })
  @ApiResponse({ status: 200 })
  async getDulieudansoB10(@Query() model: getDulieuDansoDto): Promise<any> {
    return await this.service.getDulieudansoB10(model);
  }

  @Put('danso-bangb10')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 10. Tỉ suất nhập cư di cư (B10*)' })
  async editDulieudansoB10(
    @Query() query: PrmDulieudansoB10Dto,
    @Body() model: EditDulieudansoB10Dto,
  ): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.service.editDulieudansoB10(query, filteredModel);
  }

  @Get('danso-bangb9')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: '11. Kết quả dự báo dân số tỉnh (B9)' })
  @ApiResponse({ status: 200 })
  async getDulieudansoB9(@Query() model: getDulieuDansoDto): Promise<any> {
    return await this.service.getDulieudansoB9(model);
  }

  @Put('danso-bangb9')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 11. Kết quả dự báo dân số tỉnh (B9)' })
  async editDulieudansoB9(
    @Query() query: PrmDulieudansoB9Dto,
    @Body() model: EditDulieudansoB9Dto,
  ): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.service.editDulieudansoB9(query, filteredModel);
  }

  @Get('danso-llld')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: '12. Dự báo nguồn lực lượng lao động' })
  @ApiResponse({ status: 200 })
  async getDubaoLLLD(@Query() model: getDulieuDansoDto): Promise<any> {
    return await this.service.getDubaoLLLD(model);
  }

  @Put('danso-llld')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 12. Dự báo nguồn lực lượng lao động' })
  async editDubaoLLLD(
    @Query() query: PrmDubaoLLLDDto,
    @Body() model: EditDubaoLLLDDto,
  ): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.service.editDubaoLLLD(query, filteredModel);
  }

  @Get('m04-t01')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Mẫu 04 TT01 TTLD',
    description:
      'duyetCapphong:Duyệt TP, duyettrungtam: Duyệt GĐTT, duyetQuanly: Duyệt cấp trên, duyetcapso: Duyệt lãnh đạo ',
  })
  @ApiResponse({ status: 200 })
  async getMau04TTLD(@Query() model: getM04TTLDDto): Promise<any> {
    return await this.service.getMau04TTLD(model);
  }

  @Post('m04-t01')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Mẫu 04 TT01 TTLD' })
  async addMau04TTLD(
    @Body() model: CreateMau04TTLDDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.service.addMau04TTLD(filteredModel, Author);
  }

  @Put('m04-t01')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: 'Sửa Mẫu 04 TT01 TTLD',
    description: 'id = idBaocao',
  })
  async editMau04TTLD(
    @Query('id') id: string,
    @Body() body: CreateMau04TTLDDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.service.editMau04TTLD(id, filteredModel, Author);
  }

  @Delete('m04-t01')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: 'Xoá Mẫu 04 TT01 TTLD',
    description: 'id = idBaocao',
  })
  async deleteMau04TTLD(@Query('id') id: string): Promise<any> {
    return await this.service.deleteMau04TTLD(id);
  }

  @Get('m04-t01-chitiet')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Mẫu 04 TT01 TTLD Chi tiết',
    description: 'id: idBaocao',
  })
  @ApiResponse({ status: 200 })
  async getMau04TTLDChitiet(@Query('id') id: string): Promise<any> {
    return await this.service.getMau04TTLDChitiet(id);
  }

  @Put('m04-t01-chitiet')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: 'Sửa Mẫu 04 TT01 TTLD Chi tiết',
  })
  async editMau04TTLDChitiet(
    @Query() parm: PrmMau04TTLDChitietDto,
    @Body() body: EditMau04TTLDChitietDto,
  ): Promise<any> {
    const filteredModel = filterStringFields(body);
    return await this.service.editMau04TTLDChitiet(parm, filteredModel);
  }
}
