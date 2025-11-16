import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import {
  Body,
  Controller,
  Delete,
  Get,
  Post,
  Put,
  Query,
  Req,
  Res,
  UploadedFile,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { DanhMucBSService } from 'src/service/danhMucBS.service';
import { JwtAuthGuard } from 'src/common/auth/jwt-auth.guard';
import { filterStringFields } from 'src/common/utils';
import { Request, Response } from 'express';
import {
  CreateDmkynangDto,
  EditDmkynangDto,
  CreateDkLamviecDto,
  EditDkLamviecDto,
  CreateDmkinhnghiemDto,
  EditDmkinhnghiemDto,
  CreateDmPhucloiDto,
  EditDmPhucloiDto,
  CreateDmHinhthucLamviecDto,
  EditDmHinhthucLamviecDto,
  EditDmMucdichLamviecDto,
  CreateDmMucdichLamviecDto,
  CreateDmHinhthuctuyendungDto,
  EditDmHinhthuctuyendungDto,
  CreateDmLoaihdldDto,
  EditDmLoaihdldDto,
  DmMucLuongDto,
  DmCaLamViecDto,
  CreatePhongbanDto,
  EditPhongbanDto,
  CreateDmnhanvienDto,
  EditDmnhanvienDto,
  CreateDmVithevieclamDto,
  EditDmVithevieclamDto,
  CreateDmLoaiHinhNoilamviecDto,
  EditDmLoaiHinhNoilamviecDto,
  EditDmLoaiThatnghiepDto,
  CreateDmLoaiThatnghiepDto,
  CreateDmTgThatnghiepDto,
  EditDmTgThatnghiepDto,
  CreateDmLoaiBhDto,
  EditDmLoaiBhDto,
  EditDmhocviDto,
  CreateDmhocviDto,
  DmQuymoLdDto,
  EditDmCapduyetDto,
  CreateDmCapduyetDto,
  GetHSnhanvienDto,
} from 'src/common/dto/danhMucBS.dto';
import { DanhMucService } from 'src/service/danhMuc.service';
import {
  CreateDmDoiTuongDto,
  CreateDmTgLamViecDto,
  EditDmDoiTuongDto,
  EditDmTgLamViecDto,
  SearchDanhmucDto,
} from 'src/common/dto/danhMuc.dto';
import { ExcelService } from 'src/service/excel.service';
import { UnitOfWork } from 'src/provider/unitOfWork';
import { FileInterceptor } from '@nestjs/platform-express';
import { multerOptions } from 'src/common/fileUpload/multer';
// import { logger } from 'src/logger';
// import { SearchBaseDto } from 'src/common/dto/common.dto';
@Controller('bo-sung')
@ApiTags('Danh Muc Bo Sung - Dung chung')
@ApiBearerAuth()
export class DanhmucBosungController {
  constructor(
    private readonly danhmucBSService: DanhMucBSService,
    private readonly danhmucService: DanhMucService,
    private readonly excelService: ExcelService,
    private readonly uow: UnitOfWork,
  ) {}

  // Danh muc bo sung
  @Get('')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục bổ sung - Dùng chung' })
  async getDmBoSung(): Promise<any> {
    return await this.danhmucBSService.getDmBoSung();
  }

  // 1. Kỹ năng nghề nghiệp
  @Get('ky-nang')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '1. Kỹ năng nghề nghiệp' })
  async getDmkynang(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucBSService.getDmkynang(model);
  }

  @Get('ky-nang/export')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '1. Xuất File Kỹ năng nghề nghiệp' })
  async exportDmkynang(@Res() res: Response): Promise<any> {
    let _data = await this.uow
      .TbDmkynangRepo()
      .getAll()
      .orderBy((x) => x.displayOrder);
    // return res.json(_data);
    return await this.excelService.generateExcel(_data, res, 'KY_NANG');
  }

  @Post('ky-nang')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm 1. Kỹ năng nghề nghiệp' })
  async addDmkynang(
    @Body() model: CreateDmkynangDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.addDmkynang(filteredModel, Author);
  }

  @Put('ky-nang')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 1. Kỹ năng nghề nghiệp' })
  async editDmkynang(
    @Query('id') id: string,
    @Body() model: EditDmkynangDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;

    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.editDmkynang(id, filteredModel, Author);
  }

  @Delete('ky-nang')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá 1. Kỹ năng nghề nghiệp' })
  async deleteDmkynang(@Query('id') id: string): Promise<any> {
    return await this.danhmucBSService.deleteDmkynang(id);
  }
  // 2. Điều kiện làm việc
  @Get('dieu-kien')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2. Điều kiện làm việc' })
  async getDkLamviec(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucBSService.getDkLamviec(model);
  }

  @Get('dieu-kien/export')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2. Xuất File Điều kiện làm việc' })
  async exportDkLamviec(@Res() res: Response): Promise<any> {
    let _data = await this.uow
      .TbDkLamviecRepo()
      .getAll()
      .orderBy((x) => x.displayOrder);
    // return res.json(_data);
    return await this.excelService.generateExcel(_data, res, 'BS_2');
  }

  @Post('dieu-kien')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm 2. Điều kiện làm việc' })
  async addDkLamviec(
    @Body() model: CreateDkLamviecDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.addDkLamviec(filteredModel, Author);
  }

  @Put('dieu-kien')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 2. Điều kiện làm việc' })
  async editDkLamviec(
    @Query('id') id: string,
    @Body() model: EditDkLamviecDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;

    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.editDkLamviec(id, filteredModel, Author);
  }

  @Delete('dieu-kien')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá 2. Điều kiện làm việc' })
  async deleteDkLamviec(@Query('id') id: string): Promise<any> {
    return await this.danhmucBSService.deleteDkLamviec(id);
  }
  // 3. Kinh nghiệm làm việc
  @Get('kinh-nghiem')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '3. Kinh nghiệm làm việc' })
  async getDmkinhnghiem(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucBSService.getDmkinhnghiem(model);
  }

  @Get('kinh-nghiem/export')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '3. Xuất File Kinh nghiệm làm việc' })
  async exportDmkinhnghiem(@Res() res: Response): Promise<any> {
    let _data = await this.uow
      .TbDmkinhnghiemRepo()
      .getAll()
      .orderBy((x) => x.displayOrder);
    // return res.json(_data);
    return await this.excelService.generateExcel(_data, res, 'KINH_NGHIEM');
  }

  @Post('kinh-nghiem')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm 3. Kinh nghiệm làm việc' })
  async addDmkinhnghiem(
    @Body() model: CreateDmkinhnghiemDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.addDmkinhnghiem(filteredModel, Author);
  }

  @Put('kinh-nghiem')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 3. Kinh nghiệm làm việc' })
  async editDmkinhnghiem(
    @Query('id') id: string,
    @Body() model: EditDmkinhnghiemDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;

    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.editDmkinhnghiem(
      id,
      filteredModel,
      Author,
    );
  }

  @Delete('kinh-nghiem')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá 3. Kinh nghiệm làm việc' })
  async deleteDmkinhnghiem(@Query('id') id: string): Promise<any> {
    return await this.danhmucBSService.deleteDmkinhnghiem(id);
  }
  // 4. Phuc loi xa hoi
  @Get('phuc-loi')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '4. Phúc lợi xã hội' })
  async getDmPhucloi(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucBSService.getDmPhucloi(model);
  }

  @Get('phuc-loi/export')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '4. Xuất File Phúc lợi xã hội' })
  async exportDmPhucloi(@Res() res: Response): Promise<any> {
    let _data = await this.uow
      .TbDmPhucloiRepo()
      .getAll()
      .orderBy((x) => x.displayOrder);
    // return res.json(_data);
    return await this.excelService.generateExcel(_data, res, 'DIEU_KIEN');
  }

  @Post('phuc-loi')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm 4. Phúc lợi xã hội' })
  async addDmPhucloi(
    @Body() model: CreateDmPhucloiDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.addDmPhucloi(filteredModel, Author);
  }

  @Put('phuc-loi')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 4. Phúc lợi xã hội' })
  async editDmPhucloi(
    @Query('id') id: string,
    @Body() model: EditDmPhucloiDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;

    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.editDmPhucloi(id, filteredModel, Author);
  }

  @Delete('phuc-loi')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá 4. Phúc lợi xã hội' })
  async deleteDmPhucloi(@Query('id') id: string): Promise<any> {
    return await this.danhmucBSService.deleteDmPhucloi(id);
  }
  // 5. Hinh thuc lam viec
  @Get('hinh-thuc')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '5.Hình thức làm việc' })
  async getDmHinhthucLamviec(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucBSService.getDmHinhthucLamviec(model);
  }

  @Get('hinh-thuc/export')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '5. Xuất File Hình thức làm việc' })
  async exportDmHinhthucLamviec(@Res() res: Response): Promise<any> {
    let _data = await this.uow
      .TbDmHinhthucLamviecRepo()
      .getAll()
      .orderBy((x) => x.displayOrder);
    // return res.json(_data);
    return await this.excelService.generateExcel(_data, res, 'KINH_NGHIEM');
  }

  @Post('hinh-thuc')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm 5.Hình thức làm việc' })
  async addDmHinhthucLamviec(
    @Body() model: CreateDmHinhthucLamviecDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.addDmHinhthucLamviec(
      filteredModel,
      Author,
    );
  }

  @Put('hinh-thuc')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 5.Hình thức làm việc' })
  async editDmHinhthucLamviec(
    @Query('id') id: string,
    @Body() model: EditDmHinhthucLamviecDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;

    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.editDmHinhthucLamviec(
      id,
      filteredModel,
      Author,
    );
  }

  @Delete('hinh-thuc')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá 5.Hình thức làm việc' })
  async deleteDmHinhthucLamviec(@Query('id') id: string): Promise<any> {
    return await this.danhmucBSService.deleteDmHinhthucLamviec(id);
  }
  // 6. Mục đích làm việc
  @Get('muc-dich')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '6. Mục đích làm việc' })
  async getDmMucdichLamviec(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucBSService.getDmMucdichLamviec(model);
  }

  @Get('muc-dich/export')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '5. Xuất File Mục đích làm việc' })
  async exportDmMucdichLamviec(@Res() res: Response): Promise<any> {
    let _data = await this.uow
      .TbDmMucdichLamviecRepo()
      .getAll()
      .orderBy((x) => x.displayOrder);
    // return res.json(_data);
    return await this.excelService.generateExcel(_data, res, 'KINH_NGHIEM');
  }

  @Post('muc-dich')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm 6. Mục đích làm việc' })
  async addDmMucdichLamviec(
    @Body() model: CreateDmMucdichLamviecDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.addDmMucdichLamviec(
      filteredModel,
      Author,
    );
  }

  @Put('muc-dich')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 6. Mục đích làm việc' })
  async editDmMucdichLamviec(
    @Query('id') id: string,
    @Body() model: EditDmMucdichLamviecDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;

    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.editDmMucdichLamviec(
      id,
      filteredModel,
      Author,
    );
  }

  @Delete('muc-dich')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá 6. Mục đích làm việc' })
  async deleteDmMucdichLamviec(@Query('id') id: string): Promise<any> {
    return await this.danhmucBSService.deleteDmMucdichLamviec(id);
  }
  // 7. Hình thức tuyển dụng
  @Get('hinh-thucTD')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '7. Hình thức tuyển dụng' })
  async getDmHinhthuctuyendung(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucBSService.getDmHinhthuctuyendung(model);
  }

  @Get('hinh-thucTD/export')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '5. Xuất File Hình thức tuyển dụng' })
  async exportDmHinhthuctuyendung(@Res() res: Response): Promise<any> {
    let _data = await this.uow
      .TbDmHinhthuctuyendungRepo()
      .getAll()
      .orderBy((x) => x.displayOrder);
    // return res.json(_data);
    return await this.excelService.generateExcel(_data, res, 'KINH_NGHIEM');
  }

  @Post('hinh-thucTD')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm 7. Hình thức tuyển dụng' })
  async addDmHinhthuctuyendung(
    @Body() model: CreateDmHinhthuctuyendungDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.addDmHinhthuctuyendung(
      filteredModel,
      Author,
    );
  }

  @Put('hinh-thucTD')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 7. Hình thức tuyển dụng' })
  async editDmHinhthuctuyendung(
    @Query('id') id: string,
    @Body() model: EditDmHinhthuctuyendungDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;

    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.editDmHinhthuctuyendung(
      id,
      filteredModel,
      Author,
    );
  }

  @Delete('hinh-thucTD')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá 7. Hình thức tuyển dụng' })
  async deleteDmHinhthuctuyendung(@Query('id') id: string): Promise<any> {
    return await this.danhmucBSService.deleteDmHinhthuctuyendung(id);
  }

  // 8. Loại hợp đồng lao động
  @Get('loai-hd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '8. Loại hợp đồng lao động' })
  async getDmLoaihdld(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucBSService.getDmLoaihdld(model);
  }

  @Get('loai-hd/export')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '8. Xuất File Loại hợp đồng lao động' })
  async exportDmLoaihdld(@Res() res: Response): Promise<any> {
    let _data = await this.uow
      .TbDmLoaihdldRepo()
      .getAll()
      .orderBy((x) => x.displayOrder);
    // return res.json(_data);
    return await this.excelService.generateExcel(_data, res, 'KINH_NGHIEM');
  }

  @Post('loai-hd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm 8. Loại hợp đồng lao động' })
  async addDmLoaihdld(
    @Body() model: CreateDmLoaihdldDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.addDmLoaihdld(filteredModel, Author);
  }

  @Put('loai-hd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 8. Loại hợp đồng lao động' })
  async editDmLoaihdld(
    @Query('id') id: string,
    @Body() model: EditDmLoaihdldDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;

    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.editDmLoaihdld(
      id,
      filteredModel,
      Author,
    );
  }

  @Delete('loai-hd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá 8. Loại hợp đồng lao động' })
  async deleteDmLoaihdld(@Query('id') id: string): Promise<any> {
    return await this.danhmucBSService.deleteDmLoaihdld(id);
  }
  // 9. Thoi Gian Lam Viec
  @Get('tg-lamviec')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '9. TG Làm Việc' })
  async getDmTgLamViec(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucService.getDmTgLamViec(model);
  }

  @Get('tg-lamviec/export')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '9. Xuất File TG Làm Việc' })
  async exportDmTgLamViec(@Res() res: Response): Promise<any> {
    let _data = await this.uow
      .TbDmTGLamViecRepo()
      .getAll()
      .orderBy((x) => x.displayOrder);
    // return res.json(_data);
    return await this.excelService.generateExcel(_data, res, 'TG_LAMVIEC');
  }

  @Post('tg-lamviec')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm 9. TG Làm Việc "Đã có trên Danh Mục"' })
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
  @ApiOperation({ summary: 'Sửa 9. TG Làm Việc "Đã có trên Danh Mục"' })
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
  @ApiOperation({ summary: 'Xoá 9. TG Làm Việc' })
  async deleteDmTgLamViec(@Query('id') maThoigian: number): Promise<any> {
    return await this.danhmucService.deleteDmTgLamViec(maThoigian);
  }
  // 10. Doi tuong chinh sach
  @Get('doi-tuong')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '10. Đối Tượng chính sách' })
  async getDmDoiTuong(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucBSService.getDmDoiTuong(model);
  }

  @Get('doi-tuong/export')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '10. Xuất File Đối Tượng chính sách' })
  async exportDmDoiTuong(@Res() res: Response): Promise<any> {
    let _data = await this.uow
      .TbDmDoituongRepo()
      .getAll()
      .orderBy((x) => x.displayOrder);
    // return res.json(_data);
    return await this.excelService.generateExcel(_data, res, 'DOI_TUONG');
  }

  @Post('doi-tuong')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: 'Thêm 10. Đối Tượng chính sách "Đã có trên Danh Mục"',
  })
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
  @ApiOperation({
    summary: 'Sửa 10. Đối Tượng chính sách "Đã có trên Danh Mục"',
  })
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
  @ApiOperation({ summary: 'Xoá 10. Đối Tượng chính sách' })
  async deleteDmDoiTuong(@Query('id') id: number): Promise<any> {
    return await this.danhmucService.deleteDmDoiTuong(id);
  }

  // 11. Mức lương dự kiến
  @Get('muc-luong')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '11. Mức lương dự kiến' })
  async getDmMucLuong(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucBSService.getDmMucLuong(model);
  }

  @Get('muc-luong/export')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '11. Xuất File Mức lương dự kiến' })
  async exportDmMucLuong(@Res() res: Response): Promise<any> {
    let _data = await this.uow
      .TbDmMucLuongRepo()
      .getAll()
      .orderBy((x) => x.displayOrder);
    // return res.json(_data);
    return await this.excelService.generateExcel(_data, res, 'MUC_LUONG');
  }

  @Post('muc-luong')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm 11. Mức lương dự kiến' })
  async addDmMucLuong(
    @Body() model: DmMucLuongDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.addDmMucLuong(filteredModel, Author);
  }

  @Put('muc-luong')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 11. Mức lương dự kiến' })
  async editDmMucLuong(
    @Query('id') id: string,
    @Body() model: DmMucLuongDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;

    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.editDmMucLuong(
      id,
      filteredModel,
      Author,
    );
  }

  @Delete('muc-luong')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá 11. Mức lương dự kiến' })
  async deleteDmMucLuong(@Query('id') id: string): Promise<any> {
    return await this.danhmucBSService.deleteDmMucLuong(id);
  }
  // 12. Ca làm việc
  @Get('ca-lam')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '12. Ca làm việc' })
  async getDmCaLamViec(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucBSService.getDmCaLamViec(model);
  }

  @Get('ca-lam/export')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '12. Xuất File Ca làm việc' })
  async exportDmCaLamViec(@Res() res: Response): Promise<any> {
    let _data = await this.uow
      .TbDmCaLamViecRepo()
      .getAll()
      .orderBy((x) => x.displayOrder);
    // return res.json(_data);
    return await this.excelService.generateExcel(_data, res, 'CA_LAM');
  }

  @Post('ca-lam')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm 12. Ca làm việc' })
  async addDmCaLamViec(
    @Body() model: DmCaLamViecDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.addDmCaLamViec(filteredModel, Author);
  }

  @Put('ca-lam')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 12. Ca làm việc' })
  async editDmCaLamViec(
    @Query('id') id: number,
    @Body() model: DmCaLamViecDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;

    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.editDmCaLamViec(
      id,
      filteredModel,
      Author,
    );
  }

  @Delete('ca-lam')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá 12. Ca làm việc' })
  async deleteDmCaLamViec(@Query('id') id: number): Promise<any> {
    return await this.danhmucBSService.deleteDmCaLamViec(id);
  }
  // 13. Danh sách phòng ban
  @Get('phong-ban')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '13. Danh sách phòng ban' })
  async getPhongban(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucBSService.getPhongban(model);
  }

  @Get('phong-ban/export')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '13. Xuất File Danh sách phòng ban' })
  async exportPhongban(@Res() res: Response): Promise<any> {
    let _data = await this.uow
      .TbPhongbanRepo()
      .getAll()
      .orderBy((x) => x.displayOrder);
    // return res.json(_data);
    return await this.excelService.generateExcel(_data, res, 'PHONG_BAN');
  }

  @Post('phong-ban')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm 13. Danh sách phòng ban' })
  async addPhongban(
    @Body() model: CreatePhongbanDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.addPhongban(filteredModel, Author);
  }

  @Put('phong-ban')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 13. Danh sách phòng ban' })
  async editPhongban(
    @Query('id') id: string,
    @Body() model: EditPhongbanDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;

    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.editPhongban(id, filteredModel, Author);
  }

  @Delete('phong-ban')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá 13. Danh sách phòng ban' })
  async deletePhongban(@Query('id') id: string | number): Promise<any> {
    return await this.danhmucBSService.deletePhongban(id);
  }
  // 14. Hồ sơ nhân viên
  @Get('nhan-vien')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '14. Hồ sơ nhân viên' })
  async getHsNhanvien(@Query() model: GetHSnhanvienDto): Promise<any> {
    return await this.danhmucBSService.getHsNhanvien(model);
  }

  @Get('nhan-vien/export')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '14. Xuất File Hồ sơ nhân viên' })
  async exportHsNhanvien(@Res() res: Response): Promise<any> {
    let _data = await this.uow
      .TbtbDmnhanvienRepo()
      .getAll()
      .orderBy((x) => x.sott);
    // return res.json(_data);
    return await this.excelService.generateExcel(_data, res, 'NHAN_VIEN');
  }

  @Post('nhan-vien')
  @ApiOperation({ summary: 'Thêm 14. Hồ sơ nhân viên' })
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('avatar', multerOptions))
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: CreateDmnhanvienDto })
  async addHsNhanvien(
    @Body() model: CreateDmnhanvienDto,
    @Req() req: Request,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.addHsNhanvien(
      filteredModel,
      Author,
      file,
    );
  }

  @Put('nhan-vien')
  @ApiOperation({ summary: 'Sửa 14. Hồ sơ nhân viên' })
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('avatar', multerOptions))
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: EditDmnhanvienDto })
  async editHsNhanvien(
    @Query('id') id: string,
    @Body() model: EditDmnhanvienDto,
    @Req() req: Request,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.editHsNhanvien(
      id,
      filteredModel,
      Author,
      file,
    );
  }

  @Delete('nhan-vien')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá 14. Hồ sơ nhân viên' })
  async deleteHsNhanvien(@Query('id') id: string): Promise<any> {
    return await this.danhmucBSService.deleteHsNhanvien(id);
  }
  // 15. Vị thế việc làm
  @Get('vi-the')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '15. Vị thế việc làm' })
  async getDmVithevieclam(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucBSService.getDmVithevieclam(model);
  }

  @Get('vi-the/export')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '15. Xuất File Vị thế việc làm' })
  async exportDmVithevieclam(@Res() res: Response): Promise<any> {
    let _data = await this.uow
      .TbDmVithevieclamRepo()
      .getAll()
      .orderBy((x) => x.displayOrder);
    // return res.json(_data);
    return await this.excelService.generateExcel(_data, res, 'KINH_NGHIEM');
  }

  @Post('vi-the')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm 15. Vị thế việc làm' })
  async addVithevieclam(
    @Body() model: CreateDmVithevieclamDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.addVithevieclam(filteredModel, Author);
  }

  @Put('vi-the')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 15. Vị thế việc làm' })
  async editVithevieclam(
    @Query('id') id: number,
    @Body() model: EditDmVithevieclamDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.editVithevieclam(
      id,
      filteredModel,
      Author,
    );
  }

  @Delete('vi-the')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá 15. Vị thế việc làm' })
  async deleteVithevieclam(@Query('id') id: number): Promise<any> {
    return await this.danhmucBSService.deleteVithevieclam(id);
  }
  // 16. Lĩnh vực lao động
  @Get('linh-vuc')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '16. Lĩnh vực lao động' })
  async getDmLoaiHinhNoilamviec(
    @Query() model: SearchDanhmucDto,
  ): Promise<any> {
    return await this.danhmucBSService.getDmLoaiHinhNoilamviec(model);
  }

  @Get('linh-vuc/export')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '16. Xuất File Lĩnh vực lao động' })
  async exportDmLoaiHinhNoilamviec(@Res() res: Response): Promise<any> {
    let _data = await this.uow
      .TbDmLoaiHinhNoilamviecRepo()
      .getAll()
      .orderBy((x) => x.displayOrder);
    // return res.json(_data);
    return await this.excelService.generateExcel(_data, res, 'KINH_NGHIEM');
  }

  @Post('linh-vuc')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm 16. Lĩnh vực lao động' })
  async addDmLoaiHinhNoilamviec(
    @Body() model: CreateDmLoaiHinhNoilamviecDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.addDmLoaiHinhNoilamviec(
      filteredModel,
      Author,
    );
  }

  @Put('linh-vuc')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 16. Lĩnh vực lao động' })
  async editDmLoaiHinhNoilamviec(
    @Query('id') id: number,
    @Body() model: EditDmLoaiHinhNoilamviecDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.editDmLoaiHinhNoilamviec(
      id,
      filteredModel,
      Author,
    );
  }

  @Delete('linh-vuc')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá 16. Lĩnh vực lao động' })
  async deleteDmLoaiHinhNoilamviec(@Query('id') id: number): Promise<any> {
    return await this.danhmucBSService.deleteDmLoaiHinhNoilamviec(id);
  }
  // 17. Loại thất nghiệp
  @Get('loai-tn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '17. Loại thất nghiệp' })
  async getDmLoaiThatnghiep(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucBSService.getDmLoaiThatnghiep(model);
  }

  @Get('loai-tn/export')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '17. Xuất File Loại thất nghiệp' })
  async exportDmLoaiThatnghiep(@Res() res: Response): Promise<any> {
    let _data = await this.uow
      .TbDmLoaiThatnghiepRepo()
      .getAll()
      .orderBy((x) => x.displayOrder);
    // return res.json(_data);
    return await this.excelService.generateExcel(_data, res, 'KINH_NGHIEM');
  }

  @Post('loai-tn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm 17. Loại thất nghiệp' })
  async addDmLoaiThatnghiep(
    @Body() model: CreateDmLoaiThatnghiepDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.addDmLoaiThatnghiep(
      filteredModel,
      Author,
    );
  }

  @Put('loai-tn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 17. Loại thất nghiệp' })
  async editDmLoaiThatnghiep(
    @Query('id') id: number,
    @Body() model: EditDmLoaiThatnghiepDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.editDmLoaiThatnghiep(
      id,
      filteredModel,
      Author,
    );
  }

  @Delete('loai-tn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá 17. Loại thất nghiệp' })
  async deleteDmLoaiThatnghiep(@Query('id') id: number): Promise<any> {
    return await this.danhmucBSService.deleteDmLoaiThatnghiep(id);
  }
  // 18. Thời gian thất nghiệp
  @Get('tg-tn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '18. Thời gian thất nghiệp' })
  async getDmTgThatnghiep(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucBSService.getDmTgThatnghiep(model);
  }

  @Get('tg-tn/export')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '18. Xuất File Thời gian thất nghiệp' })
  async exportDmTgThatnghiep(@Res() res: Response): Promise<any> {
    let _data = await this.uow
      .TbDmTgThatnghiepRepo()
      .getAll()
      .orderBy((x) => x.displayOrder);
    // return res.json(_data);
    return await this.excelService.generateExcel(_data, res, 'KINH_NGHIEM');
  }

  @Post('tg-tn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm 18. Thời gian thất nghiệp' })
  async addDmTgThatnghiep(
    @Body() model: CreateDmTgThatnghiepDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.addDmTgThatnghiep(filteredModel, Author);
  }

  @Put('tg-tn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 18. Thời gian thất nghiệp' })
  async editDmTgThatnghiep(
    @Query('id') id: number,
    @Body() model: EditDmTgThatnghiepDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.editDmTgThatnghiep(
      id,
      filteredModel,
      Author,
    );
  }

  @Delete('tg-tn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá 18. Thời gian thất nghiệp' })
  async deleteDmTgThatnghiep(@Query('id') id: number): Promise<any> {
    return await this.danhmucBSService.deleteDmTgThatnghiep(id);
  }
  // 19. Loại hình bảo hiểm
  @Get('bao-hiem')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '19. Loại hình bảo hiểm' })
  async getDmLoaiBh(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucBSService.getDmLoaiBh(model);
  }

  @Get('bao-hiem/export')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '19. Xuất File Loại hình bảo hiểm' })
  async exportDmLoaiBh(@Res() res: Response): Promise<any> {
    let _data = await this.uow
      .TbDmLoaiBhRepo()
      .getAll()
      .orderBy((x) => x.displayOrder);
    // return res.json(_data);
    return await this.excelService.generateExcel(_data, res, 'KINH_NGHIEM');
  }

  @Post('bao-hiem')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm 19. Loại hình bảo hiểm' })
  async addDmLoaiBh(
    @Body() model: CreateDmLoaiBhDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.addDmLoaiBh(filteredModel, Author);
  }

  @Put('bao-hiem')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 19. Loại hình bảo hiểm' })
  async editDmLoaiBh(
    @Query('id') id: number,
    @Body() model: EditDmLoaiBhDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.editDmLoaiBh(id, filteredModel, Author);
  }

  @Delete('bao-hiem')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá 19. Loại hình bảo hiểm' })
  async deleteDmLoaiBh(@Query('id') id: number): Promise<any> {
    return await this.danhmucBSService.deleteDmLoaiBh(id);
  }
  // 20. Học hàm học vị
  @Get('hoc-vi')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '20. Học hàm học vị' })
  async getDmhocvi(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucBSService.getDmhocvi(model);
  }

  @Get('hoc-vi/export')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '20. Xuất File Học hàm học vị' })
  async exportDmhocvi(@Res() res: Response): Promise<any> {
    let _data = await this.uow
      .TbDmhocviRepo()
      .getAll()
      .orderBy((x) => x.sott);
    // return res.json(_data);
    return await this.excelService.generateExcel(_data, res, 'HOC_VI');
  }

  @Post('hoc-vi')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm 20. Học hàm học vị' })
  async addDmhocvi(@Body() model: CreateDmhocviDto): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.addDmhocvi(filteredModel);
  }

  @Put('hoc-vi')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 20. Học hàm học vị' })
  async editDmhocvi(
    @Query('id') id: string,
    @Body() model: EditDmhocviDto,
  ): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.editDmhocvi(id, filteredModel);
  }

  @Delete('hoc-vi')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá 20. Học hàm học vị' })
  async deleteDmhocvi(@Query('id') id: string): Promise<any> {
    return await this.danhmucBSService.deleteDmhocvi(id);
  }
  // 21. Quy mô lao động
  @Get('quy-mold')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '21. Quy mô lao động' })
  async getDmQuymoLd(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucBSService.getDmQuymoLd(model);
  }

  @Get('quy-mold/export')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '21. Xuất File Quy mô lao động' })
  async exportDmQuymoLd(@Res() res: Response): Promise<any> {
    let _data = await this.uow
      .TbDmQuymoLdRepo()
      .getAll()
      .orderBy((x) => x.displayOrder);
    // return res.json(_data);
    return await this.excelService.generateExcel(_data, res, 'QUY_MO');
  }

  @Post('quy-mold')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm 21. Quy mô lao động' })
  async addDmQuymoLd(
    @Body() model: DmQuymoLdDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.addDmQuymoLd(filteredModel, Author);
  }

  @Put('quy-mold')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 21. Quy mô lao động' })
  async editDmQuymoLd(
    @Query('id') id: number,
    @Body() model: DmQuymoLdDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.editDmQuymoLd(id, filteredModel, Author);
  }

  @Delete('quy-mold')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá 21. Quy mô lao động' })
  async deleteDmQuymoLd(@Query('id') id: number): Promise<any> {
    return await this.danhmucBSService.deleteDmQuymoLd(id);
  }
  // 22. Phân cấp duyệt hồ sơ
  @Get('cap-duyet')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '22. Phân cấp duyệt hồ sơ' })
  async getDmCapduyet(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.danhmucBSService.getDmCapduyet(model);
  }

  @Get('cap-duyet/export')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '22. Xuất File Phân cấp duyệt hồ sơ' })
  async exportDmCapduyet(@Res() res: Response): Promise<any> {
    let _data = await this.uow.TbDmCapduyetRepo().getAll();
    // return res.json(_data);
    return await this.excelService.generateExcel(_data, res, 'CAP_DUYET');
  }

  @Post('cap-duyet')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm 22. Phân cấp duyệt hồ sơ' })
  async addDmCapduyet(@Body() model: CreateDmCapduyetDto): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.addDmCapduyet(filteredModel);
  }

  @Put('cap-duyet')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa 22. Phân cấp duyệt hồ sơ' })
  async editDmCapduyet(
    @Query('id') id: number,
    @Body() model: EditDmCapduyetDto,
  ): Promise<any> {
    const filteredModel = filterStringFields(model);
    return await this.danhmucBSService.editDmCapduyet(id, filteredModel);
  }

  @Delete('cap-duyet')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá 22. Phân cấp duyệt hồ sơ' })
  async deleteDmCapduyet(@Query('id') id: number): Promise<any> {
    return await this.danhmucBSService.deleteDmCapduyet(id);
  }
}
