import {
  Body,
  Controller,
  Delete,
  Get,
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
  ApiTags,
} from '@nestjs/swagger';
import { Request } from 'express';
import { JwtAuthGuard } from 'src/common/auth/jwt-auth.guard';
// import { SearchBaseDto } from 'src/common/dto/common.dto';
import {
  SearchDanhmucDto,
  CreateAppDonviDto,
  CreateDmBacHocDaotaoDto,
  CreateDmChucDanhDto,
  CreateDmChuyenMonDto,
  CreateDmDoiTuongDto,
  CreateDmHuyenDto,
  CreateDmLoaiHinhDoanhNghiepDto,
  CreateDmNDaotaoNgheDto,
  CreateDmNNKinhteDto,
  CreateDmNNTuyendungDto,
  CreateDmNguonThuThapDto,
  CreateDmNguonViecLamDto,
  CreateDmQuocGiaDto,
  CreateDmTTTanTatDto,
  CreateDmTgLamViecDto,
  CreateDmThonDto,
  CreateDmTinhDto,
  CreateDmTrinhDoNgoaiNguDto,
  CreateDmTrinhDoTinHocDto,
  CreateDmXanDto,
  CreateDmchuyennganhDto,
  DmCapdoNghenghiepDto,
  DmDanTocDto,
  DmHinhThucDaoTaoDto,
  DmHinhThucDoanhNghiepDto,
  DmNganhHocDto,
  DmTDHocvanDto,
  DmTDVanhoaDto,
  DmTongiaoDto,
  EditAppDonviDto,
  EditDmBacHocDaotaoDto,
  EditDmChucDanhDto,
  EditDmChuyenMonDto,
  EditDmDoiTuongDto,
  EditDmHuyenDto,
  EditDmLoaiHinhDoanhNghiepDto,
  EditDmNDaotaoNgheDto,
  EditDmNNKinhteDto,
  EditDmNNTuyendungDto,
  EditDmNguonThuThapDto,
  EditDmNguonViecLamDto,
  EditDmQuocGiaDto,
  EditDmTTTanTatDto,
  EditDmTgLamViecDto,
  EditDmThonDto,
  EditDmTinhDto,
  EditDmTrinhDoNgoaiNguDto,
  EditDmTrinhDoTinHocDto,
  EditDmXanDto,
  EditDmchuyennganhDto,
  GetDmThonDto,
  GetDmXaDto,
  GetHuyenDto,
  GetLevelJobDto,
  KhuCongnghiepDto,
  KCNDto,
  TinhtrangVieclamDto,
  PhanloaiVieclamDto,
  GetLevelJobAllDto,
  GetDmXaMoiDto,
} from 'src/common/dto/danhMuc.dto';
// import { DateFilterDto } from 'src/common/dto/thuthapTT.dto';
import { multerOptions } from 'src/common/fileUpload/multer';
import { filterStringFields } from 'src/common/utils';
import { DanhMucService } from 'src/service/danhMuc.service';

@Controller('danhmuc')
@ApiTags('Danh Muc')
@ApiBearerAuth()
export class DanhmucController {
  constructor(private readonly danhmucService: DanhMucService) {}

  @Get('chuc-danh')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Chức Danh' })
  async getDmChucDanh(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getDmChucDanh(model);
  }

  @Post('chuc-danh')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Chức Danh' })
  async addDmChucDanh(
    @Body() model: CreateDmChucDanhDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmChucDanh(filteredModel, Author);
  }

  @Put('chuc-danh')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Chức Danh' })
  async editDmChucDanh(
    @Query('id') id: number,
    @Body() model: EditDmChucDanhDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmChucDanh(id, filteredModel, Author);
  }

  @Delete('chuc-danh')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Chức Danh' })
  async deleteDmChucDanh(@Query('id') id: number): Promise<any> {
    return await this.danhmucService.deleteDmChucDanh(id);
  }

  @Get('chuyen-mon')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Chuyên Môn' })
  async getDmChuyenMon(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getDmChuyenMon(model);
  }

  @Post('chuyen-mon')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Chuyên Môn' })
  async addDmChuyenMon(
    @Body() model: CreateDmChuyenMonDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmChuyenMon(filteredModel, Author);
  }

  @Put('chuyen-mon')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Chuyên Môn' })
  async editDmChuyenMon(
    @Query('id') id: number,
    @Body() model: EditDmChuyenMonDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmChuyenMon(id, filteredModel, Author);
  }

  @Delete('chuyen-mon')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Chuyên Môn' })
  async deleteDmChuyenMon(@Query('id') id: number): Promise<any> {
    return await this.danhmucService.deleteDmChuyenMon(id);
  }
  // 10. Doi tuong chinh sach
  @Get('doi-tuong')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Đối Tượng' })
  async getDmDoiTuong(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getDmDoiTuong(model);
  }

  @Post('doi-tuong')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Đối Tượng' })
  async addDmDoiTuong(
    @Body() model: CreateDmDoiTuongDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmDoiTuong(filteredModel, Author);
  }

  @Put('doi-tuong')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Đối Tượng' })
  async editDmDoiTuong(
    @Query('id') id: number,
    @Body() model: EditDmDoiTuongDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmDoiTuong(id, filteredModel, Author);
  }

  @Delete('doi-tuong')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Đối Tượng' })
  async deleteDmDoiTuong(@Query('id') id: number): Promise<any> {
    return await this.danhmucService.deleteDmDoiTuong(id);
  }

  // Tan tat
  @Get('tt-tantat')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục TT tàn tật' })
  async getDmTTTantat(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getDmTTTantat(model);
  }

  @Post('tt-tantat')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm TT tàn tật' })
  async addDmTTTantat(
    @Body() model: CreateDmTTTanTatDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmTTTantat(filteredModel, Author);
  }

  @Put('tt-tantat')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa TT tàn tật' })
  async editDmTTTantat(
    @Query('id') id: number,
    @Body() model: EditDmTTTanTatDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmTTTantat(id, filteredModel, Author);
  }

  @Delete('tt-tantat')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá TT tàn tật' })
  async deleteDmTTTantat(@Query('id') id: number): Promise<any> {
    return await this.danhmucService.deleteDmTTTantat(id);
  }

  // Thoi Gian Lam Viec
  @Get('tg-lamviec')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục TG Làm Việc' })
  async getDmTgLamViec(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getDmTgLamViec(model);
  }

  @Post('tg-lamviec')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm TG Làm Việc' })
  async addDmTgLamViec(
    @Body() model: CreateDmTgLamViecDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmTgLamViec(filteredModel, Author);
  }

  @Put('tg-lamviec')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa TG Làm Việc' })
  async editDmTgLamViec(
    @Query('id') id: number,
    @Body() model: EditDmTgLamViecDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmTgLamViec(id, filteredModel, Author);
  }

  @Delete('tg-lamviec')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá TG Làm Việc' })
  async deleteDmTgLamViec(@Query('id') maThoigian: number): Promise<any> {
    return await this.danhmucService.deleteDmTgLamViec(maThoigian);
  }

  @Get('nganh-nghe/tuyen-dung')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Ngành nghề tuyển dụng' })
  async getDmNNTuyendung(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getDmNNTuyendung(model);
  }

  @Get('nganh-nghe/nhom-nganh')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Nhóm Ngành' })
  async getDmNhomNganh(): Promise<any> {
    return await this.danhmucService.getDmNhomNganh();
  }

  @Post('nganh-nghe/tuyen-dung')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Ngành nghề tuyển dụng' })
  async addDmNNTuyendung(
    @Body() model: CreateDmNNTuyendungDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmNNTuyendung(filteredModel, Author);
  }

  @Put('nganh-nghe/tuyen-dung')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Ngành nghề tuyển dụng' })
  async editDmNNTuyendung(
    @Query('id') id: number,
    @Body() model: EditDmNNTuyendungDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmNNTuyendung(
      id,
      filteredModel,
      Author,
    );
  }

  @Delete('nganh-nghe/tuyen-dung')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Ngành nghề tuyển dụng' })
  async deleteDmNNTuyendung(@Query('id') id: number): Promise<any> {
    return await this.danhmucService.deleteDmNNTuyendung(id);
  }

  // Nganh nghe kinh te

  @Get('nganh-nghe/kinh-te')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Ngành nghề kinh tế' })
  async getDmNNKinhte(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getDmNNKinhte(model);
  }

  @Post('nganh-nghe/kinh-te')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Ngành nghề kinh tế' })
  async addDmNNKinhte(
    @Body() model: CreateDmNNKinhteDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmNNKinhte(filteredModel, Author);
  }

  @Put('nganh-nghe/kinh-te')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Ngành nghề kinh tế' })
  async editDmNNKinhte(
    @Query('id') id: string,
    @Body() model: EditDmNNKinhteDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmNNKinhte(id, filteredModel, Author);
  }

  @Delete('nganh-nghe/kinh-te')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Ngành nghề kinh tế' })
  async deleteDmNNKinhte(@Query('id') id: string): Promise<any> {
    return await this.danhmucService.deleteDmNNKinhte(id);
  }

  @Get('nganh-nghe/dao-tao')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Ngành đào tạo nghề' })
  async getDmNDaotaoNghe(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getDmNDaotaoNghe(model);
  }

  @Post('nganh-nghe/dao-tao')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Ngành đào tạo nghề' })
  async addDmNDaotaoNghe(
    @Body() model: CreateDmNDaotaoNgheDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmNDaotaoNghe(filteredModel, Author);
  }

  @Put('nganh-nghe/dao-tao')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Ngành đào tạo nghề' })
  async editDmNDaotaoNghe(
    @Query('id') id: string,
    @Body() model: EditDmNDaotaoNgheDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmNDaotaoNghe(
      id,
      filteredModel,
      Author,
    );
  }

  @Delete('nganh-nghe/dao-tao')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Ngành đào tạo nghề' })
  async deleteDmNDaotaoNghe(@Query('id') id: string): Promise<any> {
    return await this.danhmucService.deleteDmNDaotaoNghe(id);
  }
  @Get('nganh-nghe/bac-hoc')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Bậc học đào tạo' })
  async getDmBacHocDaotao(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getDmBacHocDaotao(model);
  }

  @Post('nganh-nghe/bac-hoc')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Bậc học đào tạo' })
  async addDmBacHocDaotao(
    @Body() model: CreateDmBacHocDaotaoDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmBacHocDaotao(filteredModel, Author);
  }

  @Put('nganh-nghe/bac-hoc')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Bậc học đào tạo' })
  async editDmBacHocDaotao(
    @Query('id') id: string,
    @Body() model: EditDmBacHocDaotaoDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmBacHocDaotao(
      id,
      filteredModel,
      Author,
    );
  }

  @Delete('nganh-nghe/bac-hoc')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Bậc học đào tạo' })
  async deleteDmBacHocDaotao(@Query('id') id: string): Promise<any> {
    return await this.danhmucService.deleteDmBacHocDaotao(id);
  }
  //Cap do nghe nghiep
  @Get('nganh-nghe/cap-do-all')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục ALL Cấp độ Nghề nghiệp' })
  async getDmCapdoNghenghiepAll(
    @Query() model: GetLevelJobAllDto,
  ): Promise<any> {
    return await this.danhmucService.getDmCapdoNghenghiepAll(model);
  }

  @Get('nganh-nghe/cap-do')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Cấp độ Nghề nghiệp' })
  async getDmCapdoNghenghiep(@Query() model: GetLevelJobDto): Promise<any> {
    return await this.danhmucService.getDmCapdoNghenghiep(model);
  }

  @Post('nganh-nghe/cap-do')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Cấp độ Nghề nghiệp' })
  async addDmCapdoNghenghiep(
    @Body() model: DmCapdoNghenghiepDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmCapdoNghenghiep(
      filteredModel,
      Author,
    );
  }

  @Put('nganh-nghe/cap-do')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Cấp độ Nghề nghiệp' })
  async editDmCapdoNghenghiep(
    @Query('id') id: string,
    @Body() model: DmCapdoNghenghiepDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmCapdoNghenghiep(
      id,
      filteredModel,
      Author,
    );
  }

  @Delete('nganh-nghe/cap-do')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Cấp độ Nghề nghiệp' })
  async deleteDmCapdoNghenghiep(@Query('id') id: string): Promise<any> {
    return await this.danhmucService.deleteDmCapdoNghenghiep(id);
  }

  //DM Chuyen nganh
  @Get('nganh-nghe/chuyen-nganh')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Chuyên ngành' })
  async getDmchuyennganh(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getDmchuyennganh(model);
  }

  @Post('nganh-nghe/chuyen-nganh')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Chuyên ngành' })
  async addDmchuyennganh(@Body() model: CreateDmchuyennganhDto): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmchuyennganh(filteredModel);
  }

  @Put('nganh-nghe/chuyen-nganh')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Chuyên ngành' })
  async editDmchuyennganh(
    @Query('id') id: string,
    @Body() model: EditDmchuyennganhDto,
  ): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmchuyennganh(id, filteredModel);
  }

  @Delete('nganh-nghe/chuyen-nganh')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Chuyên ngành' })
  async deleteDmchuyennganh(@Query('id') id: string): Promise<any> {
    return await this.danhmucService.deleteDmchuyennganh(id);
  }
  //Nguon viec lam
  @Get('nguon-vieclam')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Nguồn việc làm' })
  async getDmNguonViecLam(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getDmNguonViecLam(model);
  }

  @Post('nguon-vieclam')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Nguồn việc làm' })
  async addDmNguonViecLam(
    @Body() model: CreateDmNguonViecLamDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmNguonViecLam(filteredModel, Author);
  }

  @Put('nguon-vieclam')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Nguồn việc làm' })
  async editDmNguonViecLam(
    @Query('id') id: string,
    @Body() model: EditDmNguonViecLamDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmNguonViecLam(
      id,
      filteredModel,
      Author,
    );
  }

  @Delete('nguon-vieclam')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Nguồn việc làm' })
  async deleteDmNguonViecLam(@Query('id') id: string): Promise<any> {
    return await this.danhmucService.deleteDmNguonViecLam(id);
  }
  //Nguon thu thap
  @Get('nguon-thuthap')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Nguồn thu thập' })
  async getDmNguonThuThap(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getDmNguonThuThap(model);
  }

  @Post('nguon-thuthap')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Nguồn thu thập' })
  async addDmNguonThuThap(
    @Body() model: CreateDmNguonThuThapDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmNguonThuThap(filteredModel, Author);
  }

  @Put('nguon-thuthap')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Nguồn thu thập' })
  async editDmNguonThuThap(
    @Query('id') id: string,
    @Body() model: EditDmNguonThuThapDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmNguonThuThap(
      id,
      filteredModel,
      Author,
    );
  }

  @Delete('nguon-thuthap')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Nguồn thu thập' })
  async deleteDmNguonThuThap(@Query('id') id: string): Promise<any> {
    return await this.danhmucService.deleteDmNguonThuThap(id);
  }
  // Dan toc
  @Get('dan-toc')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Dân tộc' })
  async getDmDanToc(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getDmDanToc(model);
  }

  @Post('dan-toc')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Dân tộc' })
  async addDmDanToc(
    @Body() model: DmDanTocDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmDanToc(filteredModel, Author);
  }

  @Put('dan-toc')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Dân tộc' })
  async editDmDanToc(
    @Query('id') id: string,
    @Body() model: DmDanTocDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmDanToc(id, filteredModel, Author);
  }

  @Delete('dan-toc')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Dân tộc' })
  async deleteDmDanToc(@Query('id') id: string): Promise<any> {
    return await this.danhmucService.deleteDmDanToc(id);
  }
  // Ton giao
  @Get('ton-giao')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Tôn giáo' })
  async getDmTongiao(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getDmTongiao(model);
  }

  @Post('ton-giao')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Tôn giáo' })
  async addDmTongiao(
    @Body() model: DmTongiaoDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmTongiao(filteredModel, Author);
  }

  @Put('ton-giao')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Tôn giáo' })
  async editDmTongiao(
    @Query('id') id: string,
    @Body() model: DmTongiaoDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmTongiao(id, filteredModel, Author);
  }

  @Delete('ton-giao')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Tôn giáo' })
  async deleteDmTongiao(@Query('id') id: string): Promise<any> {
    return await this.danhmucService.deleteDmTongiao(id);
  }

  // Quoc Gia
  @Get('quoc-gia')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Quốc Gia' })
  async getDmQuocGia(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getDmQuocGia(model);
  }

  @Post('quoc-gia')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Quốc Gia' })
  async addDmQuocGia(
    @Body() model: CreateDmQuocGiaDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmQuocGia(filteredModel, Author);
  }

  @Put('quoc-gia')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Quốc Gia' })
  async editDmQuocGia(
    @Query('id') id: string,
    @Body() model: EditDmQuocGiaDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmQuocGia(id, filteredModel, Author);
  }

  @Delete('quoc-gia')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Quốc Gia' })
  async deleteDmQuocGia(@Query('id') id: string): Promise<any> {
    return await this.danhmucService.deleteDmQuocGia(id);
  }
  // Hanh Chinh
  @Get('hanh-chinh/tinh')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Hành Chính -Tỉnh' })
  async getDmTinh(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getDmTinh(model);
  }

  @Get('hanh-chinh/tinhmoi')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Hành Chính -Tỉnh' })
  async getDmTinhMoi(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getDmTinhMoi(model);
  }

  @Post('hanh-chinh/tinh')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Hành Chính -Tỉnh' })
  async addDmTinh(@Body() model: CreateDmTinhDto): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmTinh(filteredModel);
  }

  @Put('hanh-chinh/tinh')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Hành Chính -Tỉnh' })
  async editDmTinh(
    @Query('id') id: string,
    @Body() model: EditDmTinhDto,
  ): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmTinh(id, filteredModel);
  }

  @Delete('hanh-chinh/tinh')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Hành Chính -Tỉnh' })
  async deleteDmTinh(@Query('id') id: string): Promise<any> {
    return await this.danhmucService.deleteDmTinh(id);
  }
  // Hanh Chinh Huyen
  @Get('hanh-chinh/huyen')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Hành Chính -Huyện' })
  async getDmHuyen(@Query() model: GetHuyenDto): Promise<any> {
    return await this.danhmucService.getDmHuyen(model);
  }

  @Post('hanh-chinh/huyen')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Hành Chính -Huyện' })
  async addDmHuyen(@Body() model: CreateDmHuyenDto): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmHuyen(filteredModel);
  }

  @Put('hanh-chinh/huyen')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Hành Chính -Huyện' })
  async editDmHuyen(
    @Query('id') id: string,
    @Body() model: EditDmHuyenDto,
  ): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmHuyen(id, filteredModel);
  }

  @Delete('hanh-chinh/huyen')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Hành Chính -Huyện' })
  async deleteDmHuyen(@Query('id') id: string): Promise<any> {
    return await this.danhmucService.deleteDmHuyen(id);
  }
  // Hanh Chinh Xa phuong
  @Get('hanh-chinh/xa')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Hành Chính -Xã phường' })
  async getDmXa(@Query() model: GetDmXaDto): Promise<any> {
    return await this.danhmucService.getDmXa(model);
  }

  @Get('hanh-chinh/xamoi')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Hành Chính -Xã mới' })
  async getDmXaMoi(@Query() model: GetDmXaMoiDto): Promise<any> {
    return await this.danhmucService.getDmXaMoi(model);
  }

  @Post('hanh-chinh/xa')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Hành Chính -Xã phường' })
  async addDmXa(@Body() model: CreateDmXanDto): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmXa(filteredModel);
  }

  @Put('hanh-chinh/xa')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Hành Chính -Xã phường' })
  async editDmXa(
    @Query('id') id: string,
    @Body() model: EditDmXanDto,
  ): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmXa(id, filteredModel);
  }

  @Delete('hanh-chinh/xa')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Hành Chính -Xã phường' })
  async deleteDmXa(@Query('id') id: string): Promise<any> {
    return await this.danhmucService.deleteDmXa(id);
  }

  // Hanh Chinh Thon Buon
  @Get('hanh-chinh/thon')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Hành Chính - Thôn buôn' })
  async getDmThon(@Query() model: GetDmThonDto): Promise<any> {
    return await this.danhmucService.getDmThon(model);
  }

  @Post('hanh-chinh/thon')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Hành Chính - Thôn buôn' })
  async addDmThon(@Body() model: CreateDmThonDto): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmThon(filteredModel);
  }

  @Put('hanh-chinh/thon')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Hành Chính - Thôn buôn' })
  async editDmThon(
    @Query('id') id: string,
    @Body() model: EditDmThonDto,
  ): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmThon(id, filteredModel);
  }

  @Delete('hanh-chinh/thon')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Hành Chính - Thôn buôn' })
  async deleteDmThon(@Query('id') id: string): Promise<any> {
    return await this.danhmucService.deleteDmThon(id);
  }
  // Nhom Trinh Do
  //  van hoa
  @Get('trinh-do/van-hoa')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Trình Độ - Văn hoá' })
  async getDmTDVanhoa(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getDmTDVanhoa(model);
  }

  @Post('trinh-do/van-hoa')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Trình Độ - Văn hoá' })
  async addDmTDVanhoa(
    @Body() model: DmTDVanhoaDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmTDVanhoa(filteredModel, Author);
  }

  @Put('trinh-do/van-hoa')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Trình Độ - Văn hoá' })
  async editDmTDVanhoa(
    @Query('id') id: string,
    @Body() model: DmTDVanhoaDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;

    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmTDVanhoa(id, filteredModel, Author);
  }

  @Delete('trinh-do/van-hoa')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Trình Độ - Văn hoá' })
  async deleteDmTDVanhoa(@Query('id') id: string): Promise<any> {
    return await this.danhmucService.deleteDmTDVanhoa(id);
  }
  //  Hoc van
  @Get('trinh-do/hoc-van')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Trình Độ - Học vấn' })
  async getDmTDHocvan(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getDmTDHocvan(model);
  }

  @Post('trinh-do/hoc-van')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Trình Độ - Học vấn' })
  async addDmTDHocvan(
    @Body() model: DmTDHocvanDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmTDHocvan(filteredModel, Author);
  }

  @Put('trinh-do/hoc-van')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Trình Độ - Học vấn' })
  async editDmTDHocvan(
    @Query('id') id: string,
    @Body() model: DmTDHocvanDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;

    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmTDHocvan(id, filteredModel, Author);
  }

  @Delete('trinh-do/hoc-van')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Trình Độ - Học vấn' })
  async deleteDmTDHocvan(@Query('id') id: string): Promise<any> {
    return await this.danhmucService.deleteDmTDHocvan(id);
  }
  //  Tin hoc
  @Get('trinh-do/tin-hoc')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Trình Độ - Tin học' })
  async getDmTrinhDoTinHoc(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getDmTrinhDoTinHoc(model);
  }

  @Post('trinh-do/tin-hoc')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Trình Độ - Tin học' })
  async addDmTrinhDoTinHoc(
    @Body() model: CreateDmTrinhDoTinHocDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmTrinhDoTinHoc(filteredModel, Author);
  }

  @Put('trinh-do/tin-hoc')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Trình Độ - Tin học' })
  async editDmTrinhDoTinHoc(
    @Query('id') id: string,
    @Body() model: EditDmTrinhDoTinHocDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;

    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmTrinhDoTinHoc(
      id,
      filteredModel,
      Author,
    );
  }

  @Delete('trinh-do/tin-hoc')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Trình Độ - Tin học' })
  async deleteDmTrinhDoTinHoc(@Query('id') id: string): Promise<any> {
    return await this.danhmucService.deleteDmTrinhDoTinHoc(id);
  }
  //  Ngoai Ngu
  @Get('trinh-do/ngoai-ngu')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Trình Độ - Ngoại ngữ' })
  async getDmTrinhDoNgoaiNgu(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getDmTrinhDoNgoaiNgu(model);
  }

  @Post('trinh-do/ngoai-ngu')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Trình Độ - Ngoại ngữ' })
  async addDmTrinhDoNgoaiNgu(
    @Body() model: CreateDmTrinhDoNgoaiNguDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmTrinhDoNgoaiNgu(
      filteredModel,
      Author,
    );
  }

  @Put('trinh-do/ngoai-ngu')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Trình Độ - Ngoại ngữ' })
  async editDmTrinhDoNgoaiNgu(
    @Query('id') id: string,
    @Body() model: EditDmTrinhDoNgoaiNguDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;

    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmTrinhDoNgoaiNgu(
      id,
      filteredModel,
      Author,
    );
  }

  @Delete('trinh-do/ngoai-ngu')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Trình Độ - Ngoại ngữ' })
  async deleteDmTrinhDoNgoaiNgu(@Query('id') id: string): Promise<any> {
    return await this.danhmucService.deleteDmTrinhDoNgoaiNgu(id);
  }
  //  Hinh thuc dao tao
  @Get('hinh-thuc/dao-tao')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Hình thức - đào tạo' })
  async getDmHinhThucDaoTao(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getDmHinhThucDaoTao(model);
  }

  @Post('hinh-thuc/dao-tao')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Hình thức - đào tạo' })
  async addDmHinhThucDaoTao(
    @Body() model: DmHinhThucDaoTaoDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmHinhThucDaoTao(filteredModel, Author);
  }

  @Put('hinh-thuc/dao-tao')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Hình thức - đào tạo' })
  async editDmHinhThucDaoTao(
    @Query('id') id: string,
    @Body() model: DmHinhThucDaoTaoDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;

    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmHinhThucDaoTao(
      id,
      filteredModel,
      Author,
    );
  }

  @Delete('hinh-thuc/dao-tao')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Hình thức - đào tạo' })
  async deleteDmHinhThucDaoTao(@Query('id') id: string): Promise<any> {
    return await this.danhmucService.deleteDmHinhThucDaoTao(id);
  }
  //  Hinh thuc doanh nghiep
  @Get('hinh-thuc/doanh-nghiep')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Hình thức - doanh nghiệp' })
  async getDmHinhThucDoanhNghiep(
    @Query() model: SearchDanhmucDto,
  ): Promise<any> {
    return await this.danhmucService.getDmHinhThucDoanhNghiep(model);
  }

  @Post('hinh-thuc/doanh-nghiep')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Hình thức - doanh nghiệp' })
  async addDmHinhThucDoanhNghiep(
    @Body() model: DmHinhThucDoanhNghiepDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmHinhThucDoanhNghiep(
      filteredModel,
      Author,
    );
  }

  @Put('hinh-thuc/doanh-nghiep')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Hình thức - doanh nghiệp' })
  async editDmHinhThucDoanhNghiep(
    @Query('id') id: string,
    @Body() model: DmHinhThucDoanhNghiepDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;

    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmHinhThucDoanhNghiep(
      id,
      filteredModel,
      Author,
    );
  }

  @Delete('hinh-thuc/doanh-nghiep')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Hình thức - doanh nghiệp' })
  async deleteDmHinhThucDoanhNghiep(@Query('id') id: string): Promise<any> {
    return await this.danhmucService.deleteDmHinhThucDoanhNghiep(id);
  }
  //  Hinh thuc loai hinh doanh nghiep
  @Get('hinh-thuc/loai-hinh')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Hình thức - loại hình doanh nghiệp' })
  async getDmLoaiHinhDoanhNghiep(): Promise<any> {
    return await this.danhmucService.getDmLoaiHinhDoanhNghiep();
  }
  @Post('hinh-thuc/loai-hinh')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Hình thức - loại hình doanh nghiệp' })
  async addDmLoaiHinhDoanhNghiep(
    @Body() model: CreateDmLoaiHinhDoanhNghiepDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addDmLoaiHinhDoanhNghiep(
      filteredModel,
      Author,
    );
  }
  @Put('hinh-thuc/loai-hinh')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Hình thức - loại hình doanh nghiệp' })
  async editDmLoaiHinhDoanhNghiep(
    @Query('id') id: string,
    @Body() model: EditDmLoaiHinhDoanhNghiepDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;

    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editDmLoaiHinhDoanhNghiep(
      id,
      filteredModel,
      Author,
    );
  }
  @Delete('hinh-thuc/loai-hinh')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Hình thức - loại hình doanh nghiệp' })
  async deleteDmLoaiHinhDoanhNghiep(@Query('id') id: string): Promise<any> {
    return await this.danhmucService.deleteDmLoaiHinhDoanhNghiep(id);
  }
  //  Noi dang ky hoc nghe
  @Get('hinh-thuc/dia-diem')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Hình thức - nơi đăng ký học nghề' })
  async getTblDmNoiDaotao(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getTblDmNoiDaotao(model);
  }
  @Post('hinh-thuc/dia-diem')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Hình thức - nơi đăng ký học nghề' })
  async addTblDmNoiDaotao(
    @Body() model: DmNganhHocDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addTblDmNoiDaotao(filteredModel, Author);
  }
  @Put('hinh-thuc/dia-diem')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Hình thức - nơi đăng ký học nghề' })
  async editTblDmNoiDaotao(
    @Query('id') id: string,
    @Body() model: DmNganhHocDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;

    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editTblDmNoiDaotao(
      id,
      filteredModel,
      Author,
    );
  }
  @Delete('hinh-thuc/dia-diem')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Hình thức - nơi đăng ký học nghề' })
  async deleteTblDmNoiDaotao(@Query('id') id: string): Promise<any> {
    return await this.danhmucService.deleteTblDmNoiDaotao(id);
  }

  //DM Don vi
  @Get('don-vi')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục DS Đơn vị' })
  async getAppDonvi(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getAppDonvi(model);
  }

  @Post('don-vi')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Thêm DS Đơn vị' })
  @UseInterceptors(FileInterceptor('logos', multerOptions))
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: CreateAppDonviDto })
  async addAppDonvi(
    @Body() model: CreateAppDonviDto,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addAppDonvi(filteredModel, file);
  }

  @Put('don-vi')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Sửa DS Đơn vị' })
  @UseInterceptors(FileInterceptor('logos', multerOptions))
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: EditAppDonviDto })
  async editAppDonvi(
    @Query('id') id: string,
    @Body() model: EditAppDonviDto,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editAppDonvi(id, filteredModel, file);
  }

  @Delete('don-vi')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá DS Đơn vị' })
  async deleteAppDonvi(@Query('id') id: string): Promise<any> {
    return await this.danhmucService.deleteAppDonvi(id);
  }

  @Get('KCN')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Khu Cong Nghiep' })
  async getKhuCongNghiep(@Query() model: KCNDto): Promise<any> {
    return await this.danhmucService.getKhuCongNghiep(model);
  }
  @Post('KCN')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Khu Cong Nghiep' })
  async addKCN(
    @Body() model: KhuCongnghiepDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addKCN(filteredModel, Author);
  }

  @Put('KCN')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Khu Cong Nghiep' })
  async editKCN(
    @Query('id') id: number,
    @Body() model: KhuCongnghiepDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editKCN(id, filteredModel, Author);
  }

  @Delete('KCN')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Khu Cong Nghiep' })
  async deleteKCN(@Query('id') id: number): Promise<any> {
    return await this.danhmucService.deleteKCN(id);
  }
  // tinh trang viec lam
  @Get('tinh-trangvl')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Tinh Trang Viec Lam' })
  async getTinhtrangvieclam(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getTinhtrangvieclam(model);
  }
  @Post('tinh-trangvl')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Tinh trang viec lam' })
  async addTinhtrangvieclam(
    @Body() model: TinhtrangVieclamDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addTinhtrangvieclam(filteredModel, Author);
  }

  @Put('tinh-trangvl')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Tinh trang viec lam' })
  async editTinhtrangvieclam(
    @Query('id') id: number,
    @Body() model: TinhtrangVieclamDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editTinhtrangvieclam(
      id,
      filteredModel,
      Author,
    );
  }

  @Delete('tinh-trangvl')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Tinh trang viec lam' })
  async deleteTinhtrangvieclam(@Query('id') id: number): Promise<any> {
    return await this.danhmucService.deleteTinhtrangvieclam(id);
  }
  // phan loai viec lam
  @Get('loai-vl')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Phan loai Viec Lam' })
  async getPhanloaivieclam(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getPhanloaivieclam(model);
  }
  @Post('loai-vl')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Phan loai viec lam' })
  async addPhanloaigvieclam(
    @Body() model: PhanloaiVieclamDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.addPhanloaigvieclam(filteredModel, Author);
  }

  @Put('loai-vl')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Phan loai viec lam' })
  async editPhanloaigvieclam(
    @Query('id') id: number,
    @Body() model: PhanloaiVieclamDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucService.editPhanloaigvieclam(
      id,
      filteredModel,
      Author,
    );
  }

  @Delete('loai-vl')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Phan loai viec lam' })
  async deletePhanloaigvieclam(@Query('id') id: number): Promise<any> {
    return await this.danhmucService.deletePhanloaigvieclam(id);
  }
}
