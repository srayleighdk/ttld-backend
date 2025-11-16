import {
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  // Param,
  Post,
  Query,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
// import { error } from 'console';
import { Request, Response } from 'express';
import { JwtAuthGuard } from 'src/common/auth/jwt-auth.guard';
// import { ExportUsersIdDto } from 'src/common/dto/user.dto';
import { logger } from 'src/logger';
import { UnitOfWork } from 'src/provider/unitOfWork';
import { ExcelService } from 'src/service/excel.service';
import { PdfService } from 'src/service/pdf.service';
// import { UserService } from 'src/service/user.service';
@Controller('files')
@ApiTags('File')
@ApiBearerAuth()
export class ExcelController {
  constructor(
    private readonly excelService: ExcelService,
    private readonly pdfService: PdfService,
    private readonly uow: UnitOfWork,
  ) {}

  // @Get('export/users')
  // @UseGuards(JwtAuthGuard)
  // @ApiOperation({ summary: 'Export Users' })
  // async exportUsers(@Res() res: Response): Promise<any> {
  //   let _userData = await this.uow.TbUserRepo().getAll();
  //   const usersData = _userData;
  //   await this.excelService.generateExcel(usersData, res, 'ALL_USER');
  // }

  // @Post('export/users')
  // @UseGuards(JwtAuthGuard)
  // @ApiOperation({ summary: 'Export Users By Ids' })
  // async exportUserById(
  //   @Res() res: Response,
  //   @Body() body: ExportUsersIdDto,
  // ): Promise<any> {
  //   const usersData = [];
  //   const processedIds = new Set();
  //   for (const element of body.id) {
  //     if (!processedIds.has(element)) {
  //       const _userData = await this.uow
  //         .TbUserRepo()
  //         .getOne()
  //         .where((x) => x.idUser)
  //         .equal(element);
  //       if (_userData) {
  //         usersData.push(_userData);
  //         processedIds.add(element);
  //       }
  //     }
  //   }
  //   console.log(usersData, 'usersData');
  //   await this.excelService.generateExcel(usersData, res, 'ALL_USER');
  // }
  @Get('export/users')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Export Users By Ids' })
  async exportUserById(
    @Res() res: Response,
    @Query('id') id: string,
  ): Promise<any> {
    const ids: number[] = id.split(',').map(Number);
    const usersData = [];
    const processedIds = new Set<number>();
    for (const userId of ids) {
      let idString = userId.toString();
      const _userData = await this.uow
        .TbUserRepo()
        .getOne()
        .where((x) => x.idUser)
        .equal(idString);
      if (_userData && !processedIds.has(userId)) {
        usersData.push(_userData);
        processedIds.add(userId);
      } else {
        logger.error(`User with id ${userId} does not exist`);
        continue;
      }
    }
    if (usersData.length > 0) {
      await this.excelService.generateExcel(usersData, res, 'ALL_USER');
    } else {
      res.status(400).json({
        message: 'Cannot generate without user data. Please check id input!',
        error: true,
        success: false,
        status: HttpStatus.BAD_REQUEST,
      });
    }
  }

  // @Post('export/groups')
  // @UseGuards(JwtAuthGuard)
  // @ApiOperation({ summary: 'Export User Groups By Ids' })
  // async exportUserGroupById(
  //   @Res() res: Response,
  //   @Body() body: ExportUsersIdDto,
  // ): Promise<any> {
  //   const groupData = [];
  //   const processedIds = new Set();
  //   for (const element of body.id) {
  //     if (!processedIds.has(element)) {
  //       const _group = await this.uow
  //         .TbUserGroupRepo()
  //         .getOne()
  //         .where((x) => x.idUserGroup)
  //         .equal(element); // Adjust this line based on your ORM or query builder syntax

  //       if (_group) {
  //         groupData.push(_group);
  //         processedIds.add(element);
  //       }
  //     }
  //   }
  //   console.log(groupData, 'groupData');
  //   await this.excelService.generateExcel(groupData, res, 'ALL_GROUP');
  // }
  @Get('export/groups')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Export User Group by Id' })
  async exportUserGroups(
    @Res() res: Response,
    @Query('id') id: string,
  ): Promise<any> {
    // Split the id string by comma and remove surrounding double quotes
    const ids: string[] = id
      .split(',')
      .map((item) => item.replace(/"/g, '').trim());

    // Filter out any empty strings (in case there are consecutive commas or leading/trailing commas)
    const filteredIds: string[] = ids.filter((item) => item !== '');

    const groupData = [];
    const processedIds = new Set<string>(); // Use string type for processedIds

    for (const idString of filteredIds) {
      const _userData = await this.uow
        .TbUserGroupRepo()
        .getOne()
        .where((x) => x.idUserGroup)
        .equal(idString);

      if (_userData && !processedIds.has(idString)) {
        groupData.push(_userData);
        processedIds.add(idString);
      } else {
        logger.error(`Group with id ${idString} does not exist`);
        continue;
      }
    }

    if (groupData.length > 0) {
      await this.excelService.generateExcel(groupData, res, 'ALL_GROUP');
    } else {
      res.status(HttpStatus.BAD_REQUEST).json({
        message:
          'Cannot generate without valid group data. Please check id input!',
        error: true,
        success: false,
        status: HttpStatus.BAD_REQUEST,
      });
    }
  }
  @Get('template/users')
  // @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Export Template Users' })
  async exportUserGroupsTemplate(@Res() res: Response): Promise<any> {
    const tempData = [
      {
        idUser: '',
        idUserGroup: 'ADMIN',
        manv: '0001.00001',
        userName: 'username',
        password: '123456',
        name: 'Quản trị',
        phone: '123456789',
        email: 'dvvltayninh@gmail.com',
        address: 'Số 1291, CMT8,p. Hiệp Ninh, tp Tây Ninh, tỉnh Tây Ninh',
        displayOrder: 0,
        createdDate: '2016-01-27T14:43:15.410Z',
        createdBy: 'SYSTEM',
        modifiredDate: '2024-05-16T15:25:48.717Z',
        modifiredBy: 'admin',
        status: true,
        isAdmin: true,
        duyetbientap: true,
        duyetchuyentin: true,
        duyetcapphong: true,
        duyetgiamdoc: true,
        idCapduyet: 3,
        birthday: '1979-11-18',
      },
    ];
    await this.excelService.generateExcel(tempData, res, 'USERS_TEMPLATE');
  }

  @Get('template/groups')
  // @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Export Template User Groups' })
  async exportGroupsTemplate(@Res() res: Response): Promise<any> {
    const tempData = [
      {
        idUserGroup: 'TTTTLD',
        parentId: '',
        name: 'Phòng thông tin thị trường lao động',
        description: 'Phòng thông tin thị trường lao động',
        displayOrder: 8,
        groupLevel: 1,
        createdDate: '2016-02-06T13:27:12.067Z',
        createdBy: 'admin',
        modifiredDate: '2023-11-18T06:02:53.753Z',
        modifiredBy: 'admin',
        status: true,
      },
    ];
    await this.excelService.generateExcel(tempData, res, 'GROUP_TEMPLATE');
  }

  @Post('import/users')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Import Users' })
  async importUsers(@Req() req: Request, @Body() body: any[]): Promise<any> {
    const Author = (req as any)?.user;
    const data = await this.excelService.readExcel(body, Author);
    // const res = await this.uow.TbUserRepo().create(data);
    return data;
  }

  // DU phong
  // @Post('upload')
  // @UseGuards(JwtAuthGuard)
  // @UseInterceptors(FileInterceptor('file'))
  // @ApiOperation({ summary: 'Import AD Code export File' })
  // @ApiBody({
  //   schema: {
  //     type: 'object',
  //     properties: {
  //       file: {
  //         type: 'file',
  //         format: 'binary',
  //       },
  //     },
  //   },
  // })
  // @ApiConsumes('multipart/form-data')
  // async importNewAdCode(@Res() res: Response, @UploadedFile() file) {
  //   logger.info(`import excel`);
  //   let resFile = await this.excelService.ImportExcelFile(file);
  //   // return { res, resFile };
  //   if (resFile) {
  //     res.setHeader(
  //       'Content-Type',
  //       'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  //     );
  //     res.setHeader(
  //       'Content-Disposition',
  //       'attachment; filename=' + 'importAdCodeResult.xlsx',
  //     );
  //     return resFile.workbook.xlsx.write(res).then(function () {
  //       res.status(201).end();
  //     });
  //   } else {
  //     res.status(202).end();
  //     return { count: resFile.countError };
  //   }
  // }

  @Get('tttt/m02tt11')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Export M02TT11' })
  async exportM02t11(@Res() res: Response): Promise<any> {
    const data = await this.uow.TbMau02Tt11Repo().getAll();
    await this.excelService.generateExcel(
      data,
      res,
      `M02TT11-${new Date().toDateString()}`,
    );
  }
  // xem in
  @Get('tttt/m02tt11/print')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Xem In M02TT11', description: 'id = idphieu' })
  async PRINTM02t11(
    @Res() res: Response,
    @Query('id') id: string,
  ): Promise<any> {
    try {
      const data = await this.uow
        .TbMau02Tt11Repo()
        .getOne()
        .where((x) => x.idphieu)
        .equal(id);

      if (!data) {
        return res.status(404).json({ message: 'Không tìm thấy dữ liệu' });
      }
      // Gọi service để tạo PDF
      const pdfPath = await this.pdfService.generatePdf('M02TT11', data);
      // Trả file PDF về cho client
      return res.download(pdfPath);
    } catch (error) {
      res
        .status(500)
        .json({ message: 'Lỗi khi tạo file', error: error.message });
    }
  }

  @Get('tttt/m01PLI')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Export M01PLI/2023' })
  async exportM01PLI(@Res() res: Response): Promise<any> {
    const data = await this.uow.TblM01Plind23Repo().getAll();
    await this.excelService.generateExcel(
      data,
      res,
      `M01PLI-${new Date().toDateString()}`,
    );
  }
  // xem in
  @Get('tttt/m01PLI/print')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Xem In M01PLI/2023', description: 'id = idphieu' })
  async PRINTm01PLI(
    @Res() res: Response,
    @Query('id') id: string,
  ): Promise<any> {
    try {
      // Lấy dữ liệu từ database
      const data = await this.uow
        .TblM01Plind23Repo()
        .getOne()
        .where((x) => x.idphieu)
        .equal(id);
      if (!data) {
        return res.status(404).json({ message: 'Không tìm thấy dữ liệu' });
      }
      // Gọi service để tạo PDF
      const pdfPath = await this.pdfService.generatePdf('rpMauso01PLI', data);
      // Trả file PDF về cho client
      return res.download(pdfPath);
    } catch (error) {
      res
        .status(500)
        .json({ message: 'Lỗi khi tạo file', error: error.message });
    }
  }

  @Get('tttt/m01aPLI')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Export M01aPLI' })
  async exportM01APLI(@Res() res: Response): Promise<any> {
    const data = await this.uow.TblM01aPliRepo().getAll();
    await this.excelService.generateExcel(
      data,
      res,
      `M01aPLI-${new Date().toDateString()}`,
    );
  }

  // xem in
  @Get('tttt/m01aPLI/print')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Xem In M01aPLI', description: 'id = idphieu' })
  async PRINTM01aPLI(
    @Res() res: Response,
    @Query('id') id: string,
  ): Promise<any> {
    try {
      const data = await this.uow
        .TblM01aPliRepo()
        .getOne()
        .where((x) => x.idphieu)
        .equal(id);

      if (!data) {
        return res.status(404).json({ message: 'Không tìm thấy dữ liệu' });
      }
      // Gọi service để tạo PDF
      const pdfPath = await this.pdfService.generatePdf('rpMauso01APLI', data);
      // Trả file PDF về cho client
      return res.download(pdfPath);
    } catch (error) {
      throw new HttpException('Error while print :', error.message);
    }
  }

  @Get('tttt/m02PLI')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Export M02PLI' })
  async exportM02PLI(@Res() res: Response): Promise<any> {
    const data = await this.uow.TblMau02PliRepo().getAll();
    await this.excelService.generateExcel(
      data,
      res,
      `M02PLI-${new Date().toDateString()}`,
    );
  }
  // xem in
  @Get('tttt/m02PLI/print')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Xem In m02PLI', description: 'id = idphieu' })
  async PRINTm02PLI(
    @Res() res: Response,
    @Query('id') id: string,
  ): Promise<any> {
    try {
      const data = await this.uow
        .TblMau02PliRepo()
        .getOne()
        .where((x) => x.idphieu)
        .equal(id);
      if (!data) {
        return res.status(404).json({ message: 'Không tìm thấy dữ liệu' });
      }
      // Gọi service để tạo PDF
      const pdfPath = await this.pdfService.generatePdf('rpMauso02PLI', data);
      // Trả file PDF về cho client
      return res.download(pdfPath);
    } catch (error) {
      throw new HttpException('Error while print :', error.message);
    }
  }

  @Get('tttt/m03APLI')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Export M03APLI' })
  async exportm03APLI(@Res() res: Response): Promise<any> {
    const data = await this.uow.TbMau03ApliRepo().getAll();
    await this.excelService.generateExcel(
      data,
      res,
      `M03aPLI-${new Date().toDateString()}`,
    );
  }
  // xem in
  @Get('tttt/m03APLI/print')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Xem In m03APLI', description: 'id = idphieu' })
  async PRINTm03APLI(
    @Res() res: Response,
    @Query('id') id: string,
  ): Promise<any> {
    try {
      const data = await this.uow
        .TbMau03ApliRepo()
        .getOne()
        .where((x) => x.idphieu)
        .equal(id);

      if (!data) {
        return res.status(404).json({ message: 'Không tìm thấy dữ liệu' });
      }
      // Gọi service để tạo PDF
      const pdfPath = await this.pdfService.generatePdf('rpMauso03APLI', data);
      // Trả file PDF về cho client
      return res.download(pdfPath);
    } catch (error) {
      throw new HttpException('Error while print :', error.message);
    }
  }

  @Get('tttt/m01tt01')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Export M01 TT01/2022 - Sổ Cung LĐ' })
  async exportM01TT01(@Res() res: Response): Promise<any> {
    const data = await this.uow.TtldMau01cungRepo().getAll();
    await this.excelService.generateExcel(
      data,
      res,
      `M01TT01-${new Date().toDateString()}`,
    );
  }
  // xem in
  @Get('tttt/m01tt01/print')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Xem In m01tt01', description: 'id = idphieu' })
  async PRINTm01tt01(
    @Res() res: Response,
    @Query('id') id: string,
  ): Promise<any> {
    try {
      const data = await this.uow
        .TtldMau01cungRepo()
        .getOne()
        .where((x) => x.idphieu)
        .equal(id);

      if (!data) {
        return res.status(404).json({ message: 'Không tìm thấy dữ liệu' });
      }
      // Gọi service để tạo PDF
      const pdfPath = await this.pdfService.generatePdf('rpMau01TT01', data);
      // Trả file PDF về cho client
      return res.download(pdfPath);
    } catch (error) {
      throw new HttpException('Error while print :', error.message);
    }
  }

  @Get('tttt/nhucautd-m01tt11')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Export Mẫu 01TT11 - Nhu cầu tuyển dụng' })
  async exportM01TT11(@Res() res: Response): Promise<any> {
    const data = await this.uow.TblMau01Tt11Repo().getAll();
    await this.excelService.generateExcel(
      data,
      res,
      `NhucauTD-M01TT11-${new Date().toDateString()}`,
    );
  }
  // xem in
  @Get('tttt/nhucautd-m01tt11/print')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Xem In Mẫu 01TT11', description: 'id = idphieu' })
  async PRINT01TT11(
    @Res() res: Response,
    @Query('id') id: string,
  ): Promise<any> {
    try {
      const data = await this.uow
        .TblMau01Tt11Repo()
        .getOne()
        .where((x) => x.idphieu)
        .equal(id);
      if (!data) {
        return res.status(404).json({ message: 'Không tìm thấy dữ liệu' });
      }
      // Gọi service để tạo PDF
      const pdfPath = await this.pdfService.generatePdf('Mau01TT11', data);
      // Trả file PDF về cho client
      return res.download(pdfPath);
    } catch (error) {
      throw new HttpException('Error while print :', error.message);
    }
  }

  @Get('tttt/m03pli')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Export Phiếu cung ứng LĐ (M3/PLI)' })
  async exportMau03Pli(@Res() res: Response): Promise<any> {
    const data = await this.uow.TbMau03PliRepo().getAll();
    await this.excelService.generateExcel(
      data,
      res,
      `Mau03Pli-${new Date().toDateString()}`,
    );
  }
  // xem in
  @Get('tttt/m03pli/print')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Xem In (M3/PLI)', description: 'id = idphieu' })
  async PRINM3PLI(@Res() res: Response, @Query('id') id: string): Promise<any> {
    const data = await this.uow
      .TbMau03PliRepo()
      .getOne()
      .where((x) => x.idphieu)
      .equal(id);
    return res.json(data);
    // await this.excelService.generateExcel(
    //   data,
    //   res,
    //   `M02TT11-${new Date().toDateString()}`,
    // );
  }

  @Get('tttt/m03tt01-ldnn')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Export Lao động nước ngoài M03TT01' })
  async exportM03TT01(@Res() res: Response): Promise<any> {
    const data = await this.uow.TbLdnnMau03Repo().getAll();
    await this.excelService.generateExcel(
      data,
      res,
      `LDNN-M03TT01-${new Date().toDateString()}`,
    );
  }
  // xem in
  @Get('tttt/m03tt01-ldnn/print')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Xem In M03TT01', description: 'id = idphieu' })
  async PRINM03TT01(
    @Res() res: Response,
    @Query('id') id: string,
  ): Promise<any> {
    try {
      const data = await this.uow
        .TbLdnnMau03Repo()
        .getOne()
        .where((x) => x.idphieu)
        .equal(id);
      if (!data) {
        return res.status(404).json({ message: 'Không tìm thấy dữ liệu' });
      }
      // Gọi service để tạo PDF
      const pdfPath = await this.pdfService.generatePdf('rpMau03TT01', data);
      // Trả file PDF về cho client
      return res.download(pdfPath);
    } catch (error) {
      throw new HttpException('Error while print :', error.message);
    }
  }

  @Get('tttt/m03tt11-dsld')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Export Danh sách người lao động M03TT11' })
  async exportDSNLD(@Res() res: Response): Promise<any> {
    const data = await this.uow.TbDSNLDRepo().getAll();
    await this.excelService.generateExcel(
      data,
      res,
      `M03TT11-DSNLD-${new Date().toDateString()}`,
    );
  }
  // xem in
  @Get('tttt/m03tt11-dsld/print')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Xem In người lao động M03TT11',
    description: 'id = idphieu',
  })
  async PRINMDSNLD(
    @Res() res: Response,
    @Query('id') id: string,
  ): Promise<any> {
    try {
      const data = await this.uow
        .TbDSNLDRepo()
        .getOne()
        .where((x) => x.idphieu)
        .equal(id);

      if (!data) {
        return res.status(404).json({ message: 'Không tìm thấy dữ liệu' });
      }
      // Gọi service để tạo PDF
      const pdfPath = await this.pdfService.generatePdf('M03TT11', data);
      // Trả file PDF về cho client
      return res.download(pdfPath);
    } catch (error) {
      throw new HttpException('Error while print :', error.message);
    }
  }

  @Get('tttt/nha-td')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Export Danh sách nhà tuyển dụng' })
  async exportNhaTuyendung(@Res() res: Response): Promise<any> {
    const data = await this.uow.TblNhaTuyenDungRepo().getAll();
    await this.excelService.generateExcel(
      data,
      res,
      `NhaTuyendung-${new Date().toDateString()}`,
    );
  }

  @Get('tttt/biendongvl')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Export Biến động việc làm' })
  async exportBiendongVL(@Res() res: Response): Promise<any> {
    const data = await this.uow.TbM28BiendongRepo().getAll();
    await this.excelService.generateExcel(
      data,
      res,
      `BiendongVL-${new Date().toDateString()}`,
    );
  }
  // xem in
  @Get('tttt/biendongvl/print')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Xem In Biến động việc làm',
    description: 'id = idphieu',
  })
  async PRINMBiendongVL(
    @Res() res: Response,
    @Query('id') id: string,
  ): Promise<any> {
    try {
      const data = await this.uow
        .TbM28BiendongRepo()
        .getOne()
        .where((x) => x.idphieu)
        .equal(id);
      if (!data) {
        return res.status(404).json({ message: 'Không tìm thấy dữ liệu' });
      }
      // Gọi service để tạo PDF
      const pdfPath = await this.pdfService.generatePdf(
        'rpDNSolaodongBandau',
        data,
        true,
      );
      // Trả file PDF về cho client
      return res.download(pdfPath);
    } catch (error) {
      throw new HttpException('Error while print :', error.message);
    }
  }

  @Get('tttt/chapnoi')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Export Chắp nối tuyển dụng' })
  async exportChapnoi(@Res() res: Response): Promise<any> {
    const data = await this.uow.TblChapNoiRepo().getAll();
    await this.excelService.generateExcel(
      data,
      res,
      `Chapnoi-${new Date().toDateString()}`,
    );
  }
  // xem in
  @Get('tttt/chapnoi/print')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Xem In Chắp nối tuyển dụng',
    description: 'id = id',
  })
  async PRINMChapnoi(
    @Res() res: Response,
    @Query('id') id: string,
  ): Promise<any> {
    const data = await this.uow
      .TblChapNoiRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id);
    return res.json(data);
    // await this.excelService.generateExcel(
    //   data,
    //   res,
    //   `M02TT11-${new Date().toDateString()}`,
    // );
  }

  @Get('tttt/tainanld/print')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Xem In Tai nạn lao động',
    description: 'id = id',
  })
  async PRINT_TainanLD(
    @Res() res: Response,
    @Query('id') id: string,
  ): Promise<any> {
    const data = await this.uow
      .TblM28TainanLdRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id);
    return res.json(data);
    // await this.excelService.generateExcel(
    //   data,
    //   res,
    //   `M02TT11-${new Date().toDateString()}`,
    // );
  }

  @Get('tttt/ho-gd')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Export Danh sách hộ gia đình' })
  async export_HoGiadinh(@Res() res: Response): Promise<any> {
    const data = await this.uow.TbDmHogiadinhRepo().getAll();
    await this.excelService.generateExcel(
      data,
      res,
      `HoGiadinh-${new Date().toDateString()}`,
    );
  }
  // xem in
  @Get('tttt/ho-gd/print')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Xem In hộ gia đình',
    description: 'id = id',
  })
  async PRINT_HoGiadinh(
    @Res() res: Response,
    @Query('id') id: string,
  ): Promise<any> {
    const data = await this.uow
      .TbDmHogiadinhRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id);
    return res.json(data);
    // await this.excelService.generateExcel(
    //   data,
    //   res,
    //   `M02TT11-${new Date().toDateString()}`,
    // );
  }

  @Get('tttt/m02tt01')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Export Nhu cầu TD M02TT01' })
  async export_M02TT01(@Res() res: Response): Promise<any> {
    const data = await this.uow.TtldMau02cauRepo().getAll();
    await this.excelService.generateExcel(
      data,
      res,
      `M02TT01-${new Date().toDateString()}`,
    );
  }
  // xem in
  @Get('tttt/m02tt01/print')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Xem In Nhu cầu TD M02TT01',
    description: 'id = id',
  })
  async PRINT_M02TT01(
    @Res() res: Response,
    @Query('id') id: string,
  ): Promise<any> {
    try {
      const data = await this.uow
        .TtldMau02cauRepo()
        .getOne()
        .where((x) => x.idphieu)
        .equal(id);
      if (!data) {
        return res.status(404).json({ message: 'Không tìm thấy dữ liệu' });
      }
      // Gọi service để tạo PDF
      const pdfPath = await this.pdfService.generatePdf('rpMau02TT01', data);
      // Trả file PDF về cho client
      return res.download(pdfPath);
    } catch (error) {
      throw new HttpException('Error while print :', error.message);
    }
  }

  @Get('tttt/theodoivl')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Export Theo dõi việc làm' })
  async export_TheodoiVL(@Res() res: Response): Promise<any> {
    const data = await this.uow.TblM04Plin23Repo().getAll();
    await this.excelService.generateExcel(
      data,
      res,
      `TheodoiVL-${new Date().toDateString()}`,
    );
  }
  // xem in
  @Get('tttt/theodoivl/print')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Xem In Theo dõi việc làm',
    description: 'id = id',
  })
  async PRINT_TheodoiVL(
    @Res() res: Response,
    @Query('id') id: string,
  ): Promise<any> {
    const data = await this.uow
      .TblM04Plin23Repo()
      .getOne()
      .where((x) => x.id)
      .equal(id);
    return res.json(data);
    // await this.excelService.generateExcel(
    //   data,
    //   res,
    //   `M02TT11-${new Date().toDateString()}`,
    // );
  }

  @Get('tttt/ld-khuyettat')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Export Lao động khuyết tật' })
  async export_LDKhuyettat(@Res() res: Response): Promise<any> {
    const query = this.uow
      .TblHoSoUngVienRepo()
      .createQueryBuilder('hoso')
      .leftJoinAndSelect('hoso.uvTinhtrangtantat', 'tinhtrang')
      .where('tinhtrang.tantatId != :tantanValue', { tantanValue: 7 });
    const _data = await query.getMany();
    await this.excelService.generateExcel(
      _data,
      res,
      `TheodoiVL-${new Date().toDateString()}`,
    );
  }

  @Get('tttt/baocaohd')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Export Báo cáo hoạt động' })
  async export_Baocaohd(@Res() res: Response): Promise<any> {
    const data = await this.uow.TblM04Plin23Repo().getAll();
    await this.excelService.generateExcel(
      data,
      res,
      `Baocaohd-${new Date().toDateString()}`,
    );
  }
  // xem in
  @Get('tttt/baocaohd/print')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Xem In Báo cáo hoạt động',
    description: 'id = id',
  })
  async PRINT_Baocaohd(
    @Res() res: Response,
    @Query('id') id: string,
  ): Promise<any> {
    const data = await this.uow
      .TblM04Plin23Repo()
      .getOne()
      .where((x) => x.id)
      .equal(id);
    return res.json(data);
    // await this.excelService.generateExcel(
    //   data,
    //   res,
    //   `M02TT11-${new Date().toDateString()}`,
    // );
  }

  @Get('tttt/hoso-uv')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Export Hồ sơ ứng viên - ALL' })
  async export_HosoUV(@Res() res: Response): Promise<any> {
    const data = await this.uow.TblHoSoUngVienRepo().getAll();
    await this.excelService.generateExcel(
      data,
      res,
      `Baocaohd-${new Date().toDateString()}`,
    );
  }
  // @Get('tttt/hoso-uvduyet')
  // @UseGuards(JwtAuthGuard)
  // @ApiOperation({ summary: 'Export Hồ sơ ứng viên Đã có hồ sơ' })
  // async export_HosoUVDuyet(@Res() res: Response): Promise<any> {
  //   const data = await this.uow
  //     .TblHoSoUngVienRepo()
  //     .getAll()
  //     .where((x) => x.uvDuyet)
  //     .isTrue();
  //   await this.excelService.generateExcel(
  //     data,
  //     res,
  //     `Baocaohd-${new Date().toDateString()}`,
  //   );
  // }
  // @Get('tttt/hoso-uvchuaduyet')
  // @UseGuards(JwtAuthGuard)
  // @ApiOperation({ summary: 'Export Hồ sơ ứng viên Chưa có hồ sơ' })
  // async export_HosoUVChuaDuyet(@Res() res: Response): Promise<any> {
  //   const data = await this.uow
  //     .TblHoSoUngVienRepo()
  //     .getAll()
  //     .where((x) => x.uvDuyet)
  //     .isFalse();
  //   await this.excelService.generateExcel(
  //     data,
  //     res,
  //     `Baocaohd-${new Date().toDateString()}`,
  //   );
  // }
  // xem in
  @Get('tttt/hoso-uv/print')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Xem In Hồ sơ ứng viên',
    description: 'id = id',
  })
  async PRINT_HosoUV(
    @Res() res: Response,
    @Query('id') id: string,
  ): Promise<any> {
    const data = await this.uow
      .TblHoSoUngVienRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id);
    return res.json(data);
    // await this.excelService.generateExcel(
    //   data,
    //   res,
    //   `M02TT11-${new Date().toDateString()}`,
    // );
  }
  @Get('tttt/lichhen-dn/print')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Xem In Lịch hẹn doanh nghiệp',
    description: 'id = idLichHen, type number',
  })
  async PRINT_LichhenDN(
    @Res() res: Response,
    @Query('id') id: number,
  ): Promise<any> {
    const data = this.uow
      .TblDmLichHenRepo()
      .createQueryBuilder('t')
      .innerJoin('t.idLoaiLich', 'loai')
      .where('loai.idLoaiLich = 2')
      .andWhere('t.idLichHen = :id', { id });
    return res.json(data);
    // await this.excelService.generateExcel(
    //   data,
    //   res,
    //   `M02TT11-${new Date().toDateString()}`,
    // );
  }
}
