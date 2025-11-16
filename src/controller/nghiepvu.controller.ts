// import * as path from 'path';
// import * as fs from 'fs';
// import * as multer from 'multer';
import {
  Controller,
  Get,
  Post,
  Body,
  // Param,
  UseGuards,
  UsePipes,
  ValidationPipe,
  Query,
  Req,
  Put,
  Delete,
  UseInterceptors,
  // UploadedFile,
  UploadedFiles,
  Param,
  UploadedFile,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import {
  FileFieldsInterceptor,
  FileInterceptor,
  // FileInterceptor,
  // FilesInterceptor,
} from '@nestjs/platform-express';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { Request } from 'express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { JwtAuthGuard } from 'src/common/auth/jwt-auth.guard';
import {
  ChapnoiDto,
  createGiaiquyetVieclamDto,
  createTuyendungDto,
  getChapnoi,
  getLichhen,
  getTuyendung,
  GiaiquyetVieclamDto,
  getHosoXKLDDto,
  LichhenDto,
  createHosoXKLDDto,
  getHosoDTNDto,
  createHosoDTNDto,
  getNhansuDto,
  createNhansuDto,
  editNhansuDto,
  MonthYearDto,
  DNDkySGDDto,
  GetThumoiDNthamgiaDto,
  addPhienGDDto,
  addDnDkyPGDDto,
  addDnDkySgduvDto,
  TblDKySgdDto,
  getND70Dto,
  createND70LDNNDto,
  createND70LDNNChitietDto,
  // addDnDkySgdDto,
} from 'src/common/dto/nghiepvu.dto';
import { multerOptions } from 'src/common/fileUpload/multer';
import { filterStringFields } from 'src/common/utils';
import { UnitOfWork } from 'src/provider/unitOfWork';
import { DanhMucService } from 'src/service/danhMuc.service';
import { DanhMucBSService } from 'src/service/danhMucBS.service';
import { ExcelService } from 'src/service/excel.service';
import { NghiepvuService } from 'src/service/nghiepvu.service';

@Controller('nghiep-vu')
@ApiTags('Nghiệp Vụ')
@ApiBearerAuth()
export class NghiepVuController {
  constructor(
    // private readonly danhmucBSService: DanhMucBSService,
    // private readonly danhmucService: DanhMucService,
    private readonly nghiepvuService: NghiepvuService,
    // private readonly excelService: ExcelService,
    private readonly uow: UnitOfWork,
  ) {}

  @Get('tuyendung')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2. Thông tin tuyển dụng',
    description:
      'duyet = 0 -> chưa duyệt , duyet = 1 đã duyệt , duyet = 2 tất cả ; status = 0 -> hết hiệu lực , status = 1 còn hiệu lực , status = 2 tất cả ',
  })
  async getTuyendung(@Query() model: getTuyendung): Promise<any> {
    return await this.nghiepvuService.getTuyendung(model);
  }

  @Post('tuyendung')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2. Thông tin tuyển dụng' })
  async createTuyendung(
    @Body() body: createTuyendungDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.createTuyendung(filteredModel, Author);
  }

  @Put('tuyendung')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2. Thông tin tuyển dụng',
    description: 'id = idTuyenDung',
  })
  async editTuyendung(
    @Query('id') id: string,
    @Body() body: createTuyendungDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.editTuyendung(id, filteredModel, Author);
  }

  @Delete('tuyendung')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2. Xoá Thông tin tuyển dụng',
    description: 'id = idTuyenDung',
  })
  async deleteTuyendung(@Query('id') id: string): Promise<any> {
    return await this.nghiepvuService.deleteTuyendung(id);
  }

  @Get('moi-phiengd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.1. Mời tham gia phiên giao dịch',
    // description:
    //   'status = 0 -> Không đạt , status = 1 Đạt , status = 2 tất cả ',
  })
  async moiPhienGiaoDich(): Promise<any> {
    const lastItem = await this.uow
      .TblDmPhienGiaoDichRepo()
      .createQueryBuilder('phienGiaoDich')
      .orderBy('phienGiaoDich.createdDate', 'DESC')
      .getOne();
    const id = lastItem.id;
    return await this.nghiepvuService.moiPhienGiaoDich(id);
  }

  @Post('lap-phiengd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.2. Tạo danh sách mời phiên gd',
    // description:
    //   'status = 0 -> Không đạt , status = 1 Đạt , status = 2 tất cả ',
  })
  async createDanhsachMoiphienGd(): Promise<any> {
    return await this.nghiepvuService.createDanhsachMoiphienGd();
  }

  @Get('tt-sangd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.3. Thông tin sàn giao dịch',
    // description:
    //   'status = 0 -> Không đạt , status = 1 Đạt , status = 2 tất cả ',
  })
  async ttSanGD(@Query() model: MonthYearDto): Promise<any> {
    return await this.nghiepvuService.ttSanGD(model);
  }

  @Post('tt-sangd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2.3.1 Thêm mới phiên giao dịch' })
  async createPGD(
    @Body() body: addPhienGDDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.createPGD(filteredModel, Author);
  }

  @Put('tt-sangd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.3.2 Sửa phiên giao dịch',
    // description: 'id = idTuyenDung',
  })
  async editPGD(
    @Query('id') id: number,
    @Body() body: addPhienGDDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.editPGD(id, filteredModel, Author);
  }

  @Delete('tt-sangd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.3.3. Xoá phiên giao dịch',
  })
  async deletePGD(@Query('id') id: number): Promise<any> {
    return await this.nghiepvuService.deletePGD(id);
  }

  @Get('dn-dky')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.4. DN đăng ký Phiên GD',
    description:
      'status = 1 -> Chờ duyệt , status = 2 Đã duyệt , other = tất cả ',
  })
  async dnDkySGD(@Query() model: DNDkySGDDto): Promise<any> {
    return await this.nghiepvuService.dnDkySGD(model);
  }

  @Post('dn-dky')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2.4.1 Thêm mới DN đăng ký Phiên GD' })
  async creatednDkySGD(
    @Body() body: TblDKySgdDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.creatednDkySGD(filteredModel, Author);
  }

  @Put('dn-dky')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.4.2 Sửa DN đăng ký Phiên GD',
    // description: 'id = idTuyenDung',
  })
  async editDnDky(
    @Query('id') id: string,
    @Body() body: TblDKySgdDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.editDnDky(id, filteredModel, Author);
  }

  @Delete('dn-dky')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.4.3. Xoá DN đăng ký Phiên GD',
  })
  async deleteDnDky(@Query('id') id: string): Promise<any> {
    return await this.nghiepvuService.deleteDnDky(id);
  }

  @Get('thumoi-pgd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.5. Mời tham gia PGD -> list DN đăng ký',
    description:
      'status = 1 -> Chờ xử lý , status = 2 Đã xuất file , status = 3 đã gửi mail, other = tất cả ',
  })
  async getThumoiThamgiaPGD(
    @Query() model: GetThumoiDNthamgiaDto,
  ): Promise<any> {
    return await this.nghiepvuService.getThumoiThamgiaPGD(model);
  }

  @Post('thumoi-pgd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.5.1 Mời tham gia PGD -> thêm mới DN đăng ký Phiên GD',
  })
  async creatednDkyPGD(
    @Body() body: addDnDkyPGDDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.creatednDkyPGD(filteredModel, Author);
  }

  @Put('thumoi-pgd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.5.2 Mời tham gia PGD -> sửa DN đăng ký Phiên GD',
    // description: 'id = idTuyenDung',
  })
  async editDnDkySGD(
    @Query('id') id: string,
    @Body() body: addDnDkyPGDDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.editDnDkySGD(id, filteredModel, Author);
  }

  @Delete('thumoi-pgd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.5.3 Mời tham gia PGD -> xoá DN đăng ký Phiên GD',
  })
  async deleteDnDkySGD(@Query('id') id: number): Promise<any> {
    return await this.nghiepvuService.deleteDnDkySGD(id);
  }

  @Get('uv-dkyphien')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.6. Ứng viên đăng ký phiên',
    description:
      'status = 1 -> Chờ xử lý , status = 2 Đã xuất file , status = 3 đã gửi mail, other = tất cả ',
  })
  async UnvDkyPhien(@Query() model: GetThumoiDNthamgiaDto): Promise<any> {
    return await this.nghiepvuService.UnvDkyPhien(model);
  }

  @Post('uv-dkyphien')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.6.1 thêm mới Ứng viên đăng ký phiên',
  })
  async createUVDkyPhien(
    @Body() body: addDnDkySgduvDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.createUVDkyPhien(filteredModel, Author);
  }

  @Put('uv-dkyphien')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.6.2 sửa Ứng viên đăng ký phiên',
    // description: 'id = idTuyenDung',
  })
  async editUVDkyPhien(
    @Query('id') id: string,
    @Body() body: addDnDkyPGDDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.editUVDkyPhien(id, filteredModel, Author);
  }

  @Delete('uv-dkyphien')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.6.3 xoá Ứng viên đăng ký phiên',
  })
  async deleteUVDkyPhien(@Query('id') id: string): Promise<any> {
    return await this.nghiepvuService.deleteUVDkyPhien(id);
  }

  @Get('uv-dkyvtvl')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.7. Ứng viên đăng ký vị trí việc làm',
    // description:
    //   'status = 0 -> Không đạt , status = 1 Đạt , status = 2 tất cả ',
  })
  async UnvDkyVitriVL(@Query() model: DNDkySGDDto): Promise<any> {
    return await this.nghiepvuService.UnvDkyVitriVL(model);
  }

  @Get('kq-chapnoi')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.8. Thông tin chọn kết quả chắp nối',
    // description:
    //   'status = 0 -> Không đạt , status = 1 Đạt , status = 2 tất cả ',
  })
  async ttKQChapnoi(): Promise<any> {
    return await this.nghiepvuService.ttKQChapnoi();
  }

  @Get('chapnoi')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '3. Chắp nối tuyển dụng',
    description:
      'status = 0 -> Không đạt , status = 1 Đạt , status = 2 tất cả ',
  })
  async getChapnoi(@Query() model: getChapnoi): Promise<any> {
    return await this.nghiepvuService.getChapnoi(model);
  }

  @Post('chapnoi')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '3. Chắp nối tuyển dụng' })
  async createChapnoi(
    @Body() body: ChapnoiDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.createChapnoi(filteredModel, Author);
  }

  @Put('chapnoi')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '3. Chắp nối tuyển dụng',
    // description: 'id = idTuyenDung',
  })
  async editChapnoi(
    @Query('id') id: number,
    @Body() body: createTuyendungDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.editChapnoi(id, filteredModel, Author);
  }

  @Delete('chapnoi')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '3. Xoá Chắp nối tuyển dụng',
  })
  async deleteChapnoi(@Query('id') id: number): Promise<any> {
    return await this.nghiepvuService.deleteChapnoi(id);
  }
  // chap noi
  @Get('lichhen-uv')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '4. Lịch hẹn ứng viên',
    description: 'status--0 còn hạn|1 quá hạn| 2 All',
  })
  async getLichhenUv(@Query() model: getLichhen): Promise<any> {
    return await this.nghiepvuService.getLichhenUv(model);
  }

  @Post('lichhen-uv')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '4.1 Tạo Lịch hẹn ứng viên' })
  async createLichhenUv(
    @Body() body: LichhenDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.createLichhenUv(filteredModel, Author);
  }

  @Put('lichhen-uv')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '4.2 Sửa Lịch hẹn ứng viên',
    // description: 'id = idTuyenDung',
  })
  async editLichhenUv(
    @Query('id') id: number,
    @Body() body: LichhenDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.editLichhen(id, filteredModel, Author);
  }

  @Delete('lichhen-uv')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '4.3 Xoá Lịch hẹn ứng viên',
  })
  async deleteLichhenUv(@Query('id') id: number): Promise<any> {
    return await this.nghiepvuService.deleteLichhen(id);
  }

  @Get('lichhen-dn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '5. Lịch hẹn doanh nghiệp',
    description: 'status--0 còn hạn|1 quá hạn| 2 All',
  })
  async getLichhenDn(@Query() model: getLichhen): Promise<any> {
    return await this.nghiepvuService.getLichhenDn(model);
  }

  @Post('lichhen-dn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '5.1 Tạo Lịch hẹn doanh nghiệp' })
  async createLichhenDn(
    @Body() body: LichhenDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.createLichhenDn(filteredModel, Author);
  }

  @Put('lichhen-dn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '5.2 Sửa Lịch hẹn doanh nghiệp',
    // description: 'id = idTuyenDung',
  })
  async editLichhenDn(
    @Query('id') id: number,
    @Body() body: LichhenDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.editLichhen(id, filteredModel, Author);
  }

  @Delete('lichhen-dn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '5.3 Xoá Lịch hẹn doanh nghiệp',
  })
  async deleteLichhenDn(@Query('id') id: number): Promise<any> {
    return await this.nghiepvuService.deleteLichhen(id);
  }

  @Put('duyet-lichdn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '5.4 Duyệt Lịch hẹn doanh nghiệp',
    // description: 'id = idTuyenDung',
  })
  async duyetLichhenDn(@Query('ids') ids: number[]): Promise<any> {
    return await this.nghiepvuService.duyetLichhenDn(ids);
  }

  @Put('boduyet-lichdn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '5.5 Bỏ Duyệt Lịch hẹn doanh nghiệp',
    // description: 'id = idTuyenDung',
  })
  async boDuyetLichhenDn(@Query('ids') ids: number[]): Promise<any> {
    return await this.nghiepvuService.boDuyetLichhenDn(ids);
  }

  @Get('giaiquyet-vl')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '6. Danh sách giải quyết việc làm',
    // description:
    //   'status = 0 -> Không đạt , status = 1 Đạt , status = 2 tất cả ',
  })
  async getGiaiquyetVieclam(@Query() model: GiaiquyetVieclamDto): Promise<any> {
    return await this.nghiepvuService.getGiaiquyetVieclam(model);
  }

  @Post('giaiquyet-vl')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '6.1 Tạo giải quyết việc làm' })
  async createGiaiquyeVl(
    @Body() body: createGiaiquyetVieclamDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.createGiaiquyeVl(filteredModel, Author);
  }

  @Put('giaiquyet-vl')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '6.2 Sửa giải quyết việc làm',
    // description: 'id = idTuyenDung',
  })
  async editGiaiquyetvieclam(
    @Query('id') id: string,
    @Body() body: createGiaiquyetVieclamDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.editGiaiquyetvieclam(
      id,
      filteredModel,
      Author,
    );
  }

  @Delete('giaiquyet-vl')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '6.3 Xoá giải quyết việc làm',
  })
  async deleteGiaiquyetvieclam(@Query('id') id: string): Promise<any> {
    return await this.nghiepvuService.deleteGiaiquyetvieclam(id);
  }

  @Get('hoso-xkld')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '7. Hồ sơ XKLD',
    // description:
    //   'status = 0 -> Không đạt , status = 1 Đạt , status = 2 tất cả ',
  })
  async getHosoXKLD(@Query() model: getHosoXKLDDto): Promise<any> {
    return await this.nghiepvuService.getHosoXKLD(model);
  }

  @Post('hoso-xkld')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '7.1 Tạo Hồ sơ XKLD' })
  async createHosoXKLD(
    @Body() body: createHosoXKLDDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.createHosoXKLD(filteredModel, Author);
  }

  @Put('hoso-xkld')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '7.2 Sửa Hồ sơ XKLD',
    // description: 'id = idTuyenDung',
  })
  async editHosoXKLD(
    @Query('id') id: string,
    @Body() body: createHosoXKLDDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.editHosoXKLD(id, filteredModel, Author);
  }

  @Delete('hoso-xkld')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '7.3 Xoá Hồ sơ XKLD',
  })
  async deleteHosoXKLD(@Query('id') id: string): Promise<any> {
    return await this.nghiepvuService.deleteHosoXKLD(id);
  }

  @Get('hoso-dtn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '8. Hồ sơ Đào tạo nghề',
    // description:
    //   'status = 0 -> Không đạt , status = 1 Đạt , status = 2 tất cả ',
  })
  async getHosoDTN(@Query() model: getHosoDTNDto): Promise<any> {
    return await this.nghiepvuService.getHosoDTN(model);
  }

  @Post('hoso-dtn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '8.1 Tạo Hồ sơ Đào tạo nghề' })
  async createHosoDTN(
    @Body() body: createHosoDTNDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.createHosoDTN(filteredModel, Author);
  }

  @Put('hoso-dtn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '8.2 Sửa Hồ sơ Đào tạo nghề',
    // description: 'id = idTuyenDung',
  })
  async editHosoDTN(
    @Query('id') id: string,
    @Body() body: createHosoDTNDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.editHosoDTN(id, filteredModel, Author);
  }

  @Delete('hoso-dtn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '8.3 Xoá Hồ sơ Đào tạo nghề',
  })
  async deleteHosoDTN(@Query('id') id: string): Promise<any> {
    return await this.nghiepvuService.deleteHosoDTN(id);
  }

  @Get('nhansu')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '9. Nhân sự - nhà tuyển dụng',
    description: 'Truyền idDoanhnghiep',
  })
  async getNhansu(@Query() model: getNhansuDto): Promise<any> {
    return await this.nghiepvuService.getNhansu(model);
  }

  @Post('nhansu')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '9.1 Tạo Nhân sự - nhà tuyển dụng' })
  async createNhansu(
    @Body() body: createNhansuDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.createNhansu(filteredModel, Author);
  }

  @Put('nhansu')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '9.2 Sửa Nhân sự - nhà tuyển dụng',
    description: 'id = idLienhe',
  })
  async editNhansu(
    @Query('id') id: string,
    @Body() body: editNhansuDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.editNhansu(id, filteredModel, Author);
  }

  @Delete('nhansu')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '9.3 Xoá Nhân sự - nhà tuyển dụng',
  })
  async deleteNhansu(@Query('id') id: string): Promise<any> {
    return await this.nghiepvuService.deleteNhansu(id);
  }

  // ND 70

  @Get('nd70-ldnn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '10. Tuyển dụng lao động nước ngoài',
    description:
      'duyet = 1 -> chưa duyệt ; duyet = 2 -> đã duyệt ; other -> tất cả ; ttketqua = 2 -> đã trả hồ sơ ; ttketqua = 1 -> đã tiếp nhận & đang xử lí',
  })
  async getND70LDNN(@Query() model: getND70Dto): Promise<any> {
    return await this.nghiepvuService.getND70LDNN(model);
  }

  @Post('nd70-ldnn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '10.1 Tạo Tuyển dụng lao động nước ngoài' })
  async createND70LDNN(
    @Body() body: createND70LDNNDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.createND70LDNN(filteredModel, Author);
  }

  @Put('nd70-ldnn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '10.2 Sửa Tuyển dụng lao động nước ngoài',
    description: 'id = idTuyenDung',
  })
  async editND70LDNN(
    @Query('id') id: string,
    @Body() body: createND70LDNNDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.editND70LDNN(id, filteredModel, Author);
  }

  @Delete('nd70-ldnn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '10.3 Xoá Tuyển dụng lao động nước ngoài',
  })
  async deleteND70LDNN(@Query('id') id: string): Promise<any> {
    return await this.nghiepvuService.deleteND70LDNN(id);
  }

  @Get('nd70-chitiet')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '11.1. Tuyển dụng lao động nước ngoài - Chi tiết',
    description: 'Truyền idTuyenDung',
  })
  async getND70LDNNChange(@Query('id') id: string): Promise<any> {
    return await this.nghiepvuService.getND70LDNNChange(id);
  }

  @Post('nd70-chitiet')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '11.2 Tạo Tuyển dụng lao động nước ngoài - Chi tiết',
  })
  async createND70LDNNChitiet(
    @Body() body: createND70LDNNChitietDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.createND70LDNNChitiet(
      filteredModel,
      Author,
    );
  }

  @Put('nd70-chitiet')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '11.3 Sửa Tuyển dụng lao động nước ngoài - Chi tiết',
    description: 'id = idTuyenDung',
  })
  async editND70LDNNChitiet(
    @Query('id') id: string,
    @Body() body: createND70LDNNChitietDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.nghiepvuService.editND70LDNNChitiet(
      id,
      filteredModel,
      Author,
    );
  }

  @Delete('nd70-chitiet')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '11.4 Xoá Tuyển dụng lao động nước ngoài - Chi tiết',
  })
  async deleteND70LDNNChitiet(@Query('id') id: string): Promise<any> {
    return await this.nghiepvuService.deleteND70LDNNChitiet(id);
  }

  @Get('nd70-xkld')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '12. Tuyển dụng lao động nước ngoài - XKLD',
    // description: 'Truyền idDoanhnghiep',
  })
  async getND70LDNNXkld(): Promise<any> {
    return await this.nghiepvuService.getND70LDNNXkld();
  }
}
