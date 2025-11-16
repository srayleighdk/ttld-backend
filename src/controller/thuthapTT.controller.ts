import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  // Param,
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
import { diskStorage } from 'multer';
import { extname } from 'path';
import { JwtAuthGuard } from 'src/common/auth/jwt-auth.guard';
import { SearchBaseDto } from 'src/common/dto/common.dto';
import { SearchDanhmucDto } from 'src/common/dto/danhMuc.dto';
import { getTuyendung } from 'src/common/dto/nghiepvu.dto';
import {
  AddDmHogiadinhDto,
  AddTvHoGdDto,
  BaocaoHDDto,
  BienDongDto,
  BienDongListDto,
  BiendongButtonDto,
  BiendongChitietDto,
  DKNLDM01PLIDto,
  DKNLDM01PLIKNsDto,
  DKTTM02PLIDto,
  DKTVLM01aPLIDto,
  DSNLDDto,
  DateFilterDto,
  DatesFilterDto,
  EditDmHogiadinhDto,
  EditTvHoGdDto,
  GetHoGdDto,
  GetNTDDto,
  GetTvHoGdDto,
  LdnnDto,
  M01aPliDto,
  M28BiendongDto,
  Mau01TT11Dto,
  Mau01cungTT01Dto,
  Mau02KnDto,
  Mau02TT01Dto,
  Mau02TT11Dto,
  Mau02Tt11Dto,
  NCLDM011TT11Dto,
  SoCungM01TT11Dto,
  TainanLdDto,
  TbLdnnMau03Dto,
  TheodoiTainanLDDto,
  addBaocaoHDDto,
  addBiendongChitietDto,
  addMau03ApliDto,
  addMau03PliDto,
  addNCLDM02TT01Dto,
  addNTDDto,
  addTheodoiVLDto,
  editBiendongButtonDto,
  editDKNLDM01PLIKNsDto,
  editDKTTM02PLIDto,
  editKqthnvDto,
  editMau03ApliDto,
  editMau03PliDto,
  editNTDDto,
  getKnsM01PliDto,
} from 'src/common/dto/thuthapTT.dto';
import { multerOptions } from 'src/common/fileUpload/multer';
import { filterStringFields } from 'src/common/utils';
import { TTTTServices } from 'src/service/thuthapTT.service';

@Controller('tttt')
@ApiTags('Thu thập thông tin')
@ApiBearerAuth()
export class TTTTController {
  constructor(private readonly tttservices: TTTTServices) {}

  @Get('bien-dong')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '1.1 Biến động việc làm',
    description: 'status = 1 : đang hoạt động, status = 0: không hoạt động',
  })
  async getM28Biendong(@Query() model: BienDongDto): Promise<any> {
    return await this.tttservices.getM28Biendong(model);
  }

  @Get('bien-dong-list')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '1.1.2 Danh sách ứng viên Biến động việc làm',
  })
  async getM28BiendongList(@Query() model: BienDongListDto): Promise<any> {
    return await this.tttservices.getM28BiendongList(model);
  }

  @Post('bien-dong')
  @UseGuards(JwtAuthGuard)
  @UsePipes(
    new ValidationPipe({
      transform: true,
      errorHttpStatusCode: HttpStatus.BAD_REQUEST,
    }),
  )
  @ApiOperation({ summary: '1.1 Thêm Biến động việc làm' })
  // @UseInterceptors(FileInterceptor('filePath', multerOptions))
  // @ApiConsumes('multipart/form-data')
  // @ApiBody({ type: AddDmHogiadinhDto })
  async addM28Biendong(
    @Body() body: M28BiendongDto,
    @Req() req: Request,
    // @UploadedFile() file: Express.Multer.File,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.tttservices.addM28Biendong(filteredModel, Author);
  }

  @Put('bien-dong')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '1.1 Sửa Biến động việc làm' })
  // @UseInterceptors(FileInterceptor('filePath', multerOptions))
  // @ApiConsumes('multipart/form-data')
  // @ApiBody({ type: EditDmHogiadinhDto })
  async editM28Biendong(
    @Query('id') id: string,
    @Body() body: M28BiendongDto,
    @Req() req: Request,
    // @UploadedFile() file: Express.Multer.File,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filterBody = filterStringFields(body);
    return await this.tttservices.editM28Biendong(id, filterBody, Author);
  }

  @Delete('bien-dong')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '1.1 Xoá Biến động việc làm' })
  async deleteM28Biendong(@Query('id') id: string): Promise<any> {
    return await this.tttservices.deleteM28Biendong(id);
  }

  @Get('bien-dong-chitiet')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '1.1.1 Chi tiết Biến động việc làm',
    description: '',
  })
  async getChiTietBiendong(@Query() model: BiendongChitietDto): Promise<any> {
    return await this.tttservices.getChiTietBiendong(model);
  }

  @Post('bien-dong-chitiet')
  @UseGuards(JwtAuthGuard)
  @UsePipes(
    new ValidationPipe({
      transform: true,
      errorHttpStatusCode: HttpStatus.BAD_REQUEST,
    }),
  )
  @ApiOperation({ summary: '1.1.1 Thêm Chi tiết Biến động việc làm' })
  // @UseInterceptors(FileInterceptor('filePath', multerOptions))
  // @ApiConsumes('multipart/form-data')
  // @ApiBody({ type: AddDmHogiadinhDto })
  async addChiTietBiendong(
    @Body() body: addBiendongChitietDto,
    @Req() req: Request,
    // @UploadedFile() file: Express.Multer.File,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.tttservices.addChiTietBiendong(filteredModel, Author);
  }

  @Put('bien-dong-chitiet')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '1.1.1 Sửa Chi tiết Biến động việc làm' })
  // @UseInterceptors(FileInterceptor('filePath', multerOptions))
  // @ApiConsumes('multipart/form-data')
  // @ApiBody({ type: EditDmHogiadinhDto })
  async editChiTietBiendong(
    @Query('id') id: string,
    @Body() body: addBiendongChitietDto,
    @Req() req: Request,
    // @UploadedFile() file: Express.Multer.File,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filterBody = filterStringFields(body);
    return await this.tttservices.editChiTietBiendong(id, filterBody, Author);
  }

  @Delete('bien-dong-chitiet')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '1.1.1 Xoá Chi tiết Biến động việc làm' })
  async deleteChiTietBiendong(@Query('id') id: string): Promise<any> {
    return await this.tttservices.deleteChiTietBiendong(id);
  }

  @Get('bien-dong-button')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '1.1.3 Button Biến động của ứng viên',
    description: '',
  })
  async getButtonBiendong(@Query() model: BiendongButtonDto): Promise<any> {
    return await this.tttservices.getButtonBiendong(model);
  }

  @Put('bien-dong-button')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '1.1.3 Sửa Button Biến động của ứng viên' })
  // @UseInterceptors(FileInterceptor('filePath', multerOptions))
  // @ApiConsumes('multipart/form-data')
  // @ApiBody({ type: EditDmHogiadinhDto })
  async editChiTietBiendongBtn(
    @Query('id') id: string,
    @Body() body: editBiendongButtonDto,
    @Req() req: Request,
    // @UploadedFile() file: Express.Multer.File,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filterBody = filterStringFields(body);
    return await this.tttservices.editButtonBiendong(id, filterBody, Author);
  }

  @Get('m01-pli')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '1.5 Phiếu DKNLD M01/PLI',
  })
  async getM01Plind23(@Query() model: DateFilterDto): Promise<any> {
    return await this.tttservices.getM01Plind23(model);
  }

  @Post('m01-pli')
  @UseGuards(JwtAuthGuard)
  @UsePipes(
    new ValidationPipe({
      transform: true,
      errorHttpStatusCode: HttpStatus.BAD_REQUEST,
    }),
  )
  @ApiOperation({ summary: '1.5 Thêm Phiếu DKNLD M01/PLI' })
  // @UseInterceptors(FileInterceptor('filePath', multerOptions))
  // @ApiConsumes('multipart/form-data')
  // @ApiBody({ type: AddDmHogiadinhDto })
  async addM01Plind23(
    @Body() body: DKNLDM01PLIDto,
    @Req() req: Request,
    // @UploadedFile() file: Express.Multer.File,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.tttservices.addM01Plind23(filteredModel, Author);
  }

  @Put('m01-pli')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '1.5 Sửa Phiếu DKNLD M01/PLI' })
  // @UseInterceptors(FileInterceptor('filePath', multerOptions))
  // @ApiConsumes('multipart/form-data')
  // @ApiBody({ type: EditDmHogiadinhDto })
  async editM01Plind23(
    @Query('id') id: string,
    @Body() body: DKNLDM01PLIDto,
    @Req() req: Request,
    // @UploadedFile() file: Express.Multer.File,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filterBody = filterStringFields(body);
    return await this.tttservices.editM01Plind23(id, filterBody, Author);
  }

  @Delete('m01-pli')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '1.5 Xoá Phiếu DKNLD M01/PLI' })
  async deleteM01Plind23(@Query('id') id: string): Promise<any> {
    return await this.tttservices.deleteM01Plind23(id);
  }

  @Get('m01-plikns')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '1.5.1 Kinh nghiệm làm việc M01/PLI',
    description: 'Truyền vào id phiếu cha',
  })
  async getM01PliKnsnd23(@Query() model: getKnsM01PliDto): Promise<any> {
    return await this.tttservices.getM01PliKnsnd23(model);
  }

  @Post('m01-plikns')
  @UseGuards(JwtAuthGuard)
  @UsePipes(
    new ValidationPipe({
      transform: true,
      errorHttpStatusCode: HttpStatus.BAD_REQUEST,
    }),
  )
  @ApiOperation({
    summary: '1.5 Thêm KN Làm việc Phiếu DKNLD M01/PLI',
    description: 'Truyền vào ID con ( id của kinh nghiệm làm việc )',
  })
  async addM01PliKnsnd23(@Body() body: DKNLDM01PLIKNsDto): Promise<any> {
    const filteredModel = filterStringFields(body);
    return await this.tttservices.addM01PliKnsnd23(filteredModel);
  }

  @Put('m01-plikns')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '1.5 Sửa Phiếu DKNLD M01/PLI',
    description: 'Truyền vào ID con ( id của kinh nghiệm làm việc )',
  })
  // @UseInterceptors(FileInterceptor('filePath', multerOptions))
  // @ApiConsumes('multipart/form-data')
  // @ApiBody({ type: EditDmHogiadinhDto })
  async editM01PliKnsnd23(
    @Query('id') id: string,
    @Body() body: editDKNLDM01PLIKNsDto,
    // @UploadedFile() file: Express.Multer.File,
  ): Promise<any> {
    const filterBody = filterStringFields(body);
    return await this.tttservices.editM01PliKnsnd23(id, filterBody);
  }

  @Delete('m01-plikns')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '1.5 Xoá Phiếu DKNLD M01/PLI',
    description: 'Truyền vào ID con ( id của kinh nghiệm làm việc )',
  })
  async deleteM01PliKnsnd23(@Query('id') id: string): Promise<any> {
    return await this.tttservices.deleteM01PliKnsnd23(id);
  }

  @Get('m02-pli')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '1.6 Phiếu DKTT M02/PLI',
  })
  async getMau02Pli(@Query() model: DateFilterDto): Promise<any> {
    return await this.tttservices.getMau02Pli(model);
  }

  @Post('m02-pli')
  @UseGuards(JwtAuthGuard)
  @UsePipes(
    new ValidationPipe({
      transform: true,
      errorHttpStatusCode: HttpStatus.BAD_REQUEST,
    }),
  )
  @ApiOperation({ summary: '1.6 Thêm Phiếu DKTT M02/PLI' })
  // @UseInterceptors(FileInterceptor('filePath', multerOptions))
  // @ApiConsumes('multipart/form-data')
  // @ApiBody({ type: AddDmHogiadinhDto })
  async addMau02Pli(
    @Body() body: DKTTM02PLIDto,
    @Req() req: Request,
    // @UploadedFile() file: Express.Multer.File,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.tttservices.addMau02Pli(filteredModel, Author);
  }

  @Put('m02-pli')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '1.6 Sửa Phiếu DKTT M02/PLI' })
  // @UseInterceptors(FileInterceptor('filePath', multerOptions))
  // @ApiConsumes('multipart/form-data')
  // @ApiBody({ type: EditDmHogiadinhDto })
  async editMau02Pli(
    @Query('id') id: string,
    @Body() body: DKTTM02PLIDto,
    @Req() req: Request,
    // @UploadedFile() file: Express.Multer.File,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filterBody = filterStringFields(body);
    return await this.tttservices.editMau02Pli(id, filterBody, Author);
  }

  @Delete('m02-pli')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '1.6 Xoá Phiếu DKTT M02/PLI' })
  async deleteMau02Pli(@Query('id') id: string): Promise<any> {
    return await this.tttservices.deleteMau02Pli(id);
  }

  @Get('m01a-pli')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '1.7 Phiếu DKTVL M01a/PLI',
  })
  async getTblM01aPli(@Query() model: M01aPliDto): Promise<any> {
    return await this.tttservices.getTblM01aPli(model);
  }

  @Post('m01a-pli')
  @UseGuards(JwtAuthGuard)
  @UsePipes(
    new ValidationPipe({
      transform: true,
      errorHttpStatusCode: HttpStatus.BAD_REQUEST,
    }),
  )
  @ApiOperation({
    summary: '1.7 Thêm Phiếu DKTVL M01a/PLI',
    description:
      ' idNguonThuThap : /api/danhmuc/nguon-thuthap, uvDoituongchinhsach: /api/bo-sung/doi-tuong, uvcmTrinhdo: /api/danhmuc/trinh-do/hoc-van, uvnvNganhnghe: /api/danhmuc/nganh-nghe/tuyen-dung,idBachoc : /api/danhmuc/nganh-nghe/bac-hoc, uvcmTrinhdongoaingu: /api/danhmuc/trinh-do/ngoai-ngu, idMucluong: /api/bo-sung/muc-luong, uvnvThoigian: /api/danhmuc/tg-lamviec,  uvnvHinhthuccongty: /api/danhmuc/hinh-thuc/doanh-nghiep ',
  })
  // @UseInterceptors(FileInterceptor('filePath', multerOptions))
  // @ApiConsumes('multipart/form-data')
  // @ApiBody({ type: AddDmHogiadinhDto })
  async addTblM01aPli(
    @Body() body: DKTVLM01aPLIDto,
    @Req() req: Request,
    // @UploadedFile() file: Express.Multer.File,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.tttservices.addTblM01aPli(filteredModel, Author);
  }

  @Put('m01a-pli')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '1.7 Sửa Phiếu DKTVL M01a/PLI' })
  // @UseInterceptors(FileInterceptor('filePath', multerOptions))
  // @ApiConsumes('multipart/form-data')
  // @ApiBody({ type: EditDmHogiadinhDto })
  async editTblM01aPli(
    @Query('id') id: string,
    @Body() body: editDKTTM02PLIDto,
    @Req() req: Request,
    // @UploadedFile() file: Express.Multer.File,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filterBody = filterStringFields(body);
    return await this.tttservices.editTblM01aPli(id, filterBody, Author);
  }

  @Delete('m01a-pli')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '1.7 Xoá Phiếu DKTVL M01a/PLI' })
  async deleteTblM01aPli(@Query('id') id: string): Promise<any> {
    return await this.tttservices.deleteTblM01aPli(id);
  }

  @Get('m01cung-tt01')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '1.8 Sổ Cung LĐ M01/TT01',
  })
  async getTtldMau01cung(@Query() model: SoCungM01TT11Dto): Promise<any> {
    return await this.tttservices.getTtldMau01cung(model);
  }

  @Post('m01cung-tt01')
  @UseGuards(JwtAuthGuard)
  @UsePipes(
    new ValidationPipe({
      transform: true,
      errorHttpStatusCode: HttpStatus.BAD_REQUEST,
    }),
  )
  @ApiOperation({ summary: '1.8 Thêm Sổ Cung LĐ M01/TT01' })
  // @UseInterceptors(FileInterceptor('filePath', multerOptions))
  // @ApiConsumes('multipart/form-data')
  // @ApiBody({ type: AddDmHogiadinhDto })
  async addTtldMau01cung(
    @Body() body: Mau01cungTT01Dto,
    @Req() req: Request,
    // @UploadedFile() file: Express.Multer.File,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.tttservices.addTtldMau01cung(filteredModel, Author);
  }

  @Put('m01cung-tt01')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '1.8 Sửa Sổ Cung LĐ M01/TT01' })
  // @UseInterceptors(FileInterceptor('filePath', multerOptions))
  // @ApiConsumes('multipart/form-data')
  // @ApiBody({ type: EditDmHogiadinhDto })
  async editTtldMau01cung(
    @Query('id') id: string,
    @Body() body: Mau01cungTT01Dto,
    @Req() req: Request,
    // @UploadedFile() file: Express.Multer.File,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filterBody = filterStringFields(body);
    return await this.tttservices.editTtldMau01cung(id, filterBody, Author);
  }

  @Delete('m01cung-tt01')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '1.8 Xoá Sổ Cung LĐ M01/TT01' })
  async deleteTtldMau01cung(@Query('id') id: string): Promise<any> {
    return await this.tttservices.deleteTtldMau01cung(id);
  }

  // 1.9 Theo dõi tai nạn LĐ
  @Get('tainanld')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '1.9 Theo dõi tai nạn LĐ',
  })
  async getTblM28TainanLd(@Query() model: TainanLdDto): Promise<any> {
    return await this.tttservices.getTblM28TainanLd(model);
  }

  @Post('tainanld')
  @UseGuards(JwtAuthGuard)
  @UsePipes(
    new ValidationPipe({
      transform: true,
      errorHttpStatusCode: HttpStatus.BAD_REQUEST,
    }),
  )
  @ApiOperation({ summary: '1.9 Thêm Theo dõi tai nạn LĐ' })
  // @UseInterceptors(FileInterceptor('filePath', multerOptions))
  // @ApiConsumes('multipart/form-data')
  // @ApiBody({ type: AddDmHogiadinhDto })
  async addTblM28TainanLd(
    @Body() body: TheodoiTainanLDDto,
    @Req() req: Request,
    // @UploadedFile() file: Express.Multer.File,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.tttservices.addTblM28TainanLd(filteredModel, Author);
  }

  @Put('tainanld')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '1.9 Sửa Theo dõi tai nạn LĐ' })
  // @UseInterceptors(FileInterceptor('filePath', multerOptions))
  // @ApiConsumes('multipart/form-data')
  // @ApiBody({ type: EditDmHogiadinhDto })
  async editTblM28TainanLd(
    @Query('id') id: number,
    @Body() body: TheodoiTainanLDDto,
    @Req() req: Request,
    // @UploadedFile() file: Express.Multer.File,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filterBody = filterStringFields(body);
    return await this.tttservices.editTblM28TainanLd(id, filterBody, Author);
  }

  @Delete('tainanld')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '1.9 Xoá Theo dõi tai nạn LĐ' })
  async deleteTblM28TainanLd(@Query('id') id: number): Promise<any> {
    return await this.tttservices.deleteTblM28TainanLd(id);
  }

  // ==============
  @Get('ho-gd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.1 Danh sách hộ gia đình',
    description: 'Type = 1 : Hộ khẩu , Type = 2 : KT3',
  })
  async getDmHogiadinh(@Query() model: GetHoGdDto): Promise<any> {
    return await this.tttservices.getDmHogiadinh(model);
  }

  @Post('ho-gd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(
    new ValidationPipe({
      transform: true,
      errorHttpStatusCode: HttpStatus.BAD_REQUEST,
    }),
  )
  @ApiOperation({ summary: '2.1 Thêm Danh sách hộ gia đình' })
  @UseInterceptors(FileInterceptor('filePath', multerOptions))
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: AddDmHogiadinhDto })
  async addDmHogiadinh(
    @Body() body: AddDmHogiadinhDto,
    @Req() req: Request,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.tttservices.addDmHogiadinh(filteredModel, Author, file);
  }

  @Put('ho-gd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2.1 Sửa hộ gia đình: id = maho' })
  @UseInterceptors(FileInterceptor('filePath', multerOptions))
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: EditDmHogiadinhDto })
  async editDmHogiadinh(
    @Query('id') id: string,
    @Body() body: EditDmHogiadinhDto,
    @Req() req: Request,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filterBody = filterStringFields(body);
    return await this.tttservices.editDmHogiadinh(id, filterBody, Author, file);
  }

  @Delete('ho-gd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2.1 Xoá hộ gia đình: id = maho' })
  async deleteDmHogiadinh(@Query('id') id: string): Promise<any> {
    return await this.tttservices.deleteDmHogiadinh(id);
  }

  @Get('tv-gd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.1.1 Thành viên hộ gia đình',
    description: 'Truyền vào id hộ gia đình',
  })
  async getDmThanhvienGd(@Query() model: GetTvHoGdDto): Promise<any> {
    return await this.tttservices.getDmThanhvienGd(model);
  }

  @Post('tv-gd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(
    new ValidationPipe({
      transform: true,
      errorHttpStatusCode: HttpStatus.BAD_REQUEST,
    }),
  )
  @ApiOperation({ summary: '2.1.1 Thêm Thành viên hộ gia đình' })
  // @ApiConsumes('multipart/form-data')
  // @ApiBody({ type: AddTvHoGdDto })
  async addThanhvienGd(
    @Body() body: AddTvHoGdDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.tttservices.addThanhvienGd(filteredModel, Author);
  }

  @Put('tv-gd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2.1.1 Sửa Thành viên hộ gia đình' })
  // @ApiConsumes('multipart/form-data')
  // @ApiBody({ type: EditTvHoGdDto })
  async editThanhvienGd(
    @Query('id') id: string,
    @Body() body: EditTvHoGdDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filterBody = filterStringFields(body);
    return await this.tttservices.editThanhvienGd(id, filterBody, Author);
  }

  @Delete('tv-gd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2.1.1 Xoá Thành viên hộ gia đình' })
  async deleteThanhvienGd(@Query('id') id: string): Promise<any> {
    return await this.tttservices.deleteThanhvienGd(id);
  }

  @Get('tt-gd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.1.2 Thông tin hộ gia đình',
    description: 'Truyền id = maho',
  })
  async getThongtinHoGd(@Query() model: GetTvHoGdDto): Promise<any> {
    return await this.tttservices.getThongtinHoGd(model);
  }

  @Put('tt-gd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2.1.2 Sửa Thông tin hộ gia đình' })
  // @ApiConsumes('multipart/form-data')
  // @ApiBody({ type: any })
  async updateThongTinHoGd(
    @Query('id') id: string,
    @Body() body: any,
  ): Promise<any> {
    return await this.tttservices.updateThongTinHoGd(id, body);
  }

  @Get('bd-gd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.1.3 Biến động hộ gia đình',
    description: 'Truyền id = maho',
  })
  async getBiendongGd(@Query() model: GetTvHoGdDto): Promise<any> {
    return await this.tttservices.getBiendongGd(model);
  }

  @Get('m03apli')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.3 GT Cung ứng LĐ (M3a/PLI)',
    description: 'GT Cung ứng LĐ (M3a/PLI)',
  })
  async getMau03Apli(@Query() model: DateFilterDto): Promise<any> {
    return await this.tttservices.getMau03Apli(model);
  }

  @Post('m03apli')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2.3 Thêm GT Cung ứng LĐ (M3a/PLI)' })
  async addMau03Apli(
    @Body() body: addMau03ApliDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.tttservices.addMau03Apli(filteredModel, Author);
  }

  @Put('m03apli')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2.3 Sửa GT Cung ứng LĐ (M3a/PLI)' })
  async editMau03Apli(
    @Query('id') id: string,
    @Body() body: editMau03ApliDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filterBody = filterStringFields(body);
    return await this.tttservices.editMau03Apli(id, filterBody, Author);
  }

  @Delete('m03apli')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2.3 Xoá GT Cung ứng LĐ (M3a/PLI)' })
  async deleteMau03Apli(@Query('id') id: string): Promise<any> {
    return await this.tttservices.deleteMau03Apli(id);
  }

  @Get('m03pli')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.3.1 Phiếu cung ứng LĐ (M3/PLI)',
    description: 'Phiếu cung ứng LĐ (M3/PLI)',
  })
  async getMau03Pli(@Query() model: DateFilterDto): Promise<any> {
    return await this.tttservices.getMau03Pli(model);
  }

  @Post('m03pli')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2.3.1 Phiếu cung ứng LĐnghiệp (M3/PLI)' })
  async addMau03Pli(
    @Body() body: addMau03PliDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.tttservices.addMau03Pli(filteredModel, Author);
  }

  @Put('m03pli')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2.3.1 Sửa Phiếu cung ứng LĐ (M3/PLI)' })
  async editMau03Pli(
    @Query('id') id: string,
    @Body() body: editMau03PliDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filterBody = filterStringFields(body);
    return await this.tttservices.editMau03Pli(id, filterBody, Author);
  }

  @Delete('m03pli')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2.3.1 Xoá Phiếu cung ứng LĐ (M3/PLI)' })
  async deleteMau03Pli(@Query('id') id: string): Promise<any> {
    return await this.tttservices.deleteMau03Pli(id);
  }
  @Get('m03ldnn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.4  Lao động nước ngoài M03TT01',
    description: 'Lao động nước ngoài M03TT01',
  })
  async getTbLdnnMau03(@Query() model: LdnnDto): Promise<any> {
    return await this.tttservices.getTbLdnnMau03(model);
  }

  @Post('m03ldnn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2.4 Thêm Lao động nước ngoài M03TT01' })
  async addTbLdnnMau03(
    @Body() body: TbLdnnMau03Dto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.tttservices.addTbLdnnMau03(filteredModel, Author);
  }
  addMau03PliDto;
  @Put('m03ldnn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2.4 Sửa Lao động nước ngoài M03TT01' })
  async editTbLdnnMau03(
    @Query('id') id: string,
    @Body() body: TbLdnnMau03Dto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filterBody = filterStringFields(body);
    return await this.tttservices.editTbLdnnMau03(id, filterBody, Author);
  }

  @Delete('m03ldnn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2.4 Xoá Lao động nước ngoài M03TT01' })
  async deleteTbLdnnMau03(@Query('id') id: string): Promise<any> {
    return await this.tttservices.deleteTbLdnnMau03(id);
  }

  @Get('ds-ld')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2.5 Danh sách người lao động M03TT11' })
  async getDSNLD(@Query() model: DateFilterDto): Promise<any> {
    return await this.tttservices.getDSNLD(model);
  }

  @Post('ds-ld')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2.5 Thêm Danh sách người lao động M03TT11' })
  async addDSNLD(@Body() body: DSNLDDto, @Req() req: Request): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.tttservices.addDSNLD(filteredModel, Author);
  }

  @Put('ds-ld')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2.5 Sửa Danh sách người lao động M03TT11' })
  async editDSNLD(
    @Query('id') id: string,
    @Body() body: DSNLDDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filterBody = filterStringFields(body);
    return await this.tttservices.editDSNLD(id, filterBody, Author);
  }

  @Delete('ds-ld')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2.5 Xoá Danh sách người lao động M03TT11' })
  async deleteDSNLD(@Query('id') id: string): Promise<any> {
    return await this.tttservices.deleteDSNLD(id);
  }

  @Get('m02tt11')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '2.6  Người tìm việc (M02/TT11)',
    description: 'Người tìm việc (M02/TT11), chi tiết : id = idphieu',
  })
  async getMau02Tt11(@Query() model: Mau02TT11Dto): Promise<any> {
    return await this.tttservices.getMau02Tt11(model);
  }

  @Post('m02tt11')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2.6 Thêm Người tìm việc (M02/TT11)' })
  async addMau02Tt11(
    @Body() body: Mau02Tt11Dto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    // const filteredModel = filterStringFields(body);
    return await this.tttservices.addMau02Tt11(body, Author);
  }

  @Post('m02tt11-exp')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2.6.1 Thêm Kinh nghiệm làm việc (M02/TT11)' })
  async addMau02Kn(@Body() body: Mau02KnDto): Promise<any> {
    const filteredModel = filterStringFields(body);
    return await this.tttservices.addMau02Kn(filteredModel);
  }

  @Delete('m02tt11-exp')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2.6.1 Xoá Kinh nghiệm làm việc (M02/TT11)' })
  async deleteMau02Kn(@Query('id') id: number): Promise<any> {
    return await this.tttservices.deleteMau02Kn(id);
  }

  @Put('m02tt11')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2.6 Sửa Người tìm việc (M02/TT11)' })
  async editMau02Tt11(
    @Query('id') id: string,
    @Body() body: Mau02Tt11Dto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    // const filterBody = filterStringFields(body);
    return await this.tttservices.editMau02Tt11(id, body, Author);
  }

  @Delete('m02tt11')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '2.6 Xoá Người tìm việc (M02/TT11)' })
  async deleteMau02Tt11(@Query('id') id: string): Promise<any> {
    return await this.tttservices.deleteMau02Tt11(id);
  }

  @Get('nha-tdid')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '3.1 Danh sách nhà tuyển dụng by Id',
    // description:
    //   'idStatus = 1 : Đang hoạt động, = 0: Tạm dừng HĐ , = 2 : Tất cả',
  })
  async getNTDbyId(@Query('id') id: string): Promise<any> {
    return await this.tttservices.getNTDbyId(id);
  }

  @Get('nha-td')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '3.1 Danh sách nhà tuyển dụng',
    description:
      'idStatus = 1 : Đang hoạt động, = 0: Tạm dừng HĐ , = 2 : Tất cả',
  })
  async getNTD(@Query() model: GetNTDDto): Promise<any> {
    return await this.tttservices.getNTD(model);
  }

  @Post('nha-td')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '3.1 Thêm Danh sách nhà tuyển dụng' })
  async addNTD(@Body() body: addNTDDto, @Req() req: Request): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.tttservices.addNTD(filteredModel, Author);
  }

  @Put('nha-td')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '3.1 Sửa Danh sách nhà tuyển dụng',
    description: 'id = idDoanhNghiep',
  })
  async editNTD(
    @Query('id') id: string,
    @Body() body: editNTDDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filterBody = filterStringFields(body);
    return await this.tttservices.editNTD(id, filterBody, Author);
  }

  @Put('nha-td-img/:id')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './public/nha-td', // Folder to store images
        filename: (req, file, cb) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          cb(null, `ntd-${uniqueSuffix}${ext}`);
        },
      }),
      fileFilter: (req, file, cb) => {
        if (!file.mimetype.match(/\/(jpg|jpeg|png)$/)) {
          return cb(
            new Error('Only .jpg, .jpeg, .png files are allowed!'),
            false,
          );
        }
        cb(null, true);
      },
    }),
  )
  @ApiOperation({ summary: 'Update image for nhà tuyển dụng' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: { type: 'string', format: 'binary' },
      },
    },
  })
  async updateNTDImage(
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
    @Req() req: Request,
  ): Promise<any> {
    if (!file) {
      throw new Error('File upload failed');
    }
    const imagePath = `/public/nha-td/${file.filename}`; // Public path
    const updatedNTD = await this.tttservices.updateNTDImage(id, imagePath);
    return {
      message: 'Image updated successfully',
      imagePath,
      ntdID: updatedNTD.idDoanhNghiep,
    };
  }

  @Delete('nha-td')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '3.1 Xoá Danh sách nhà tuyển dụng',
    description: 'id = idDoanhNghiep',
  })
  async deleteNTD(@Query('id') id: string): Promise<any> {
    return await this.tttservices.deleteNTD(id);
  }

  @Get('theodoi-vl')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '4 Theo dõi việc làm' })
  async getTheodoiVL(@Query() model: DatesFilterDto): Promise<any> {
    return await this.tttservices.getTheodoiVL(model);
  }

  @Post('theodoi-vl')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '4 Thêm Theo dõi việc làm' })
  async addTheodoiVL(
    @Body() body: addTheodoiVLDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.tttservices.addTheodoiVL(filteredModel, Author);
  }

  @Put('theodoi-vl')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '4 Sửa Theo dõi việc làm',
  })
  async editTheodoiVL(
    @Query('id') id: string,
    @Body() body: addTheodoiVLDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filterBody = filterStringFields(body);
    return await this.tttservices.editTheodoiVL(id, filterBody, Author);
  }

  @Delete('theodoi-vl')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '4 Xoá Theo dõi việc làm',
  })
  async deleteTheodoiVL(@Query('id') id: string): Promise<any> {
    return await this.tttservices.deleteTheodoiVL(id);
  }

  @Get('ld-khuyettat')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '5 Lao động khuyết tật' })
  async getLDKT(): Promise<any> {
    return await this.tttservices.getLDKT();
  }

  @Get('ld-khuyettat-nhucau')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '5.1 Nhu cầu TD Lao động khuyết tật' })
  async getLDKTDoituongCS(@Query() model: SearchBaseDto): Promise<any> {
    return await this.tttservices.getLDKTDoituongCS(model);
  }

  @Get('ld-khuyettat-chapnoi')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '5.2 Chắp nối TD Lao động khuyết tật' })
  async getLDKTChapnoi(@Query() model: SearchDanhmucDto): Promise<any> {
    return await this.tttservices.getLDKTChapnoi(model);
  }

  @Get('bao-caohd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '7 Báo cáo hoạt động',
    description:
      'kybaocao = 0 => Báo cáo năm, kybaocao = 1 => Báo cáo 6 tháng, kybaocao = 2 => Báo cáo quý, kybaocao = 3 => Báo cáo tháng ; option : chọn thời gian, báo cáo 6 tháng : option 1 => Đầu năm, option 2 => Cuối năm',
  })
  async getBaocaoHD(@Query() model: BaocaoHDDto): Promise<any> {
    return await this.tttservices.getBaocaoHD(model);
  }

  @Get('bao-caohdmenutest')
  async test(@Query('id') id: string) {
    return await this.tttservices.addBaocaoHdMenuI(id);
  }

  @Post('bao-caohd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '7 Thêm Báo cáo hoạt động' })
  async addBaocaoHD(
    @Body() body: addBaocaoHDDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.tttservices.addBaocaoHD(filteredModel, Author);
  }

  @Put('bao-caohd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '7 Sửa Báo cáo hoạt động',
  })
  async editBaocaoHD(
    @Query('id') id: string,
    @Body() body: addBaocaoHDDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filterBody = filterStringFields(body);
    return await this.tttservices.editBaocaoHD(id, filterBody, Author);
  }

  @Delete('bao-caohd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '7 Xoá Báo cáo hoạt động',
  })
  async deleteBaocaoHD(@Query('id') id: string): Promise<any> {
    return await this.tttservices.deleteBaocaoHD(id);
  }

  @Get('bao-caohd-menukq')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '7.1 Menu II. Kết quả thực hiện nv' })
  async getKetquaTHNV(@Query('id') id: string): Promise<any> {
    return await this.tttservices.getKetquaTHNV(id);
  }

  @Put('bao-caohd-menukq')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '7.1.1 Menu II. Edit Kết quả thực hiện nv' })
  async suaKetquaTHNV(@Body() model: editKqthnvDto): Promise<any> {
    const formatted = filterStringFields(model);
    return await this.tttservices.suaKetquaTHNV(formatted);
  }

  @Get('bao-caohd-menuttcq')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '7.1 Menu I. Thông tin tổ chức cơ quan' })
  async getKetquaInfo(@Query('id') id: string): Promise<any> {
    return await this.tttservices.getKetquaInfo(id);
  }

  @Get('nhucautd-01tt11')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '3.2 Nhu cầu TD M01TT11' })
  async getNhucauTD(@Query() model: Mau01TT11Dto): Promise<any> {
    return await this.tttservices.getNhucauTD(model);
  }

  @Get('nhucautd-01tt11-chitietdangtuyen')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '3.2.1 Chi tiết Tuyển dụng TD M01TT11 Table 1',
    description: 'id = idphieu',
  })
  async getNhucauTDChitiet(@Query() model: getTuyendung): Promise<any> {
    return await this.tttservices.getNhucauTDChitiet(model);
  }

  @Get('nhucautd-01tt11-chitietsangd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '3.2.2 Chi tiết Tuyển dụng TD M01TT11 Table 2',
    description: 'id = idDoanhnghiep',
  })
  async getNhucauTDChitiet2(@Query('id') id: string): Promise<any> {
    return await this.tttservices.getNhucauTDChitiet2(id);
  }
  @Get('nhucautd-01tt11-chitietketnoi')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '3.2.3 Chi tiết Tuyển dụng TD M01TT11 Table 3',
    description: 'id = idDoanhnghiep',
  })
  async getNhucauTDChitiet3(@Query('id') id: string): Promise<any> {
    return await this.tttservices.getNhucauTDChitiet3(id);
  }
  @Post('nhucautd-01tt11')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '3.2 Thêm Nhu cầu TD M01TT11',
    description: 'Mức độ: 0-Tốt, 1-Khá, 2-Trung Bình',
  })
  async addNhucauTD(
    @Body() body: NCLDM011TT11Dto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    // const filteredModel = filterStringFields(body);
    return await this.tttservices.addNhucauTD(body, Author);
  }

  @Put('nhucautd-01tt11')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '3.2 Sửa Nhu cầu TD M01TT11',
    description: 'id = idphieu',
  })
  async editNhucauTD(
    @Query('id') id: string,
    @Body() body: NCLDM011TT11Dto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filterBody = filterStringFields(body);
    return await this.tttservices.editNhucauTD(id, filterBody, Author);
  }

  @Delete('nhucautd-01tt11')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '3.2 Xoá Nhu cầu TD M01TT11',
    description: 'id = idphieu',
  })
  async deleteNhucauTD(@Query('id') id: string): Promise<any> {
    return await this.tttservices.deleteNhucauTD(id);
  }

  @Get('nhucautd-02tt01')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '3.3 Nhu cầu TD M02TT01',
    description: 'dieuKien = true lọc doanh nghiệp có tuyển dụng',
  })
  async getNhucauTD02(@Query() model: Mau02TT01Dto): Promise<any> {
    return await this.tttservices.getNhucauTD02(model);
  }

  @Post('nhucautd-02tt01')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '3.3 Thêm Nhu cầu TD M02TT01' })
  async addNhucauTD02(
    @Body() body: addNCLDM02TT01Dto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    return await this.tttservices.addNhucauTD02(filteredModel, Author);
  }

  @Put('nhucautd-02tt01')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '3.3 Sửa Nhu cầu TD M02TT01',
    description: 'id = idphieu',
  })
  async editNhucauTD02(
    @Query('id') id: string,
    @Body() body: addNCLDM02TT01Dto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filterBody = filterStringFields(body);
    return await this.tttservices.editNhucauTD02(id, filterBody, Author);
  }

  @Delete('nhucautd-02tt01')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '3.3 Xoá Nhu cầu TD M02TT01',
    description: 'id = idphieu',
  })
  async deleteNhucauTD02(@Query('id') id: string): Promise<any> {
    return await this.tttservices.deleteNhucauTD02(id);
  }
}
