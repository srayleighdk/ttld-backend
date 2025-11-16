import {
  Body,
  Controller,
  Delete,
  Get,
  Post,
  Put,
  Query,
  Req,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/common/auth/jwt-auth.guard';
import { KhuCongnghiepDto } from 'src/common/dto/danhMuc.dto';
import { filterStringFields } from 'src/common/utils';
import { CommonService } from 'src/service/common.service';
import { Request } from 'express';

@Controller('common')
@ApiBearerAuth()
@ApiTags('Common')
export class CommonController {
  constructor(private readonly commonService: CommonService) {}

  @Get('dan-toc')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'dan-toc' })
  async getDantoc(): Promise<any> {
    return await this.commonService.getDantoc();
  }

  @Get('ton-giao')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'ton-giao' })
  async getTonGiao(): Promise<any> {
    return await this.commonService.getTonGiao();
  }

  @Get('khu-vuc')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'khu-vuc' })
  async getKhuvuc(): Promise<any> {
    return await this.commonService.getKhuvuc();
  }

  @Get('vung')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'vung' })
  async getZone(): Promise<any> {
    return await this.commonService.getZone();
  }

  @Get('phan-loai')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'phan-loai' })
  async getPhanLoai(): Promise<any> {
    return await this.commonService.getPhanLoai();
  }

  @Get('bien-dong')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'bien-dong' })
  async getbienDong(): Promise<any> {
    return await this.commonService.getbienDong();
  }

  @Get('quan-he')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'quan-he voi chu ho' })
  async getQuanhe(): Promise<any> {
    return await this.commonService.getQuanhe();
  }

  @Get('cap-hoc')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'cap-hoc' })
  async getCaphoc(): Promise<any> {
    return await this.commonService.getCaphoc();
  }

  @Get('gdpt')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'gdpt' })
  async getGDPT(): Promise<any> {
    return await this.commonService.getGDPT();
  }

  @Get('hoc-van')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'hoc-van' })
  async getTdHocvan(): Promise<any> {
    return await this.commonService.getTdHocvan();
  }

  @Get('bac-hoc')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'bac-hoc' })
  async getBachoc(): Promise<any> {
    return await this.commonService.getBachoc();
  }

  @Get('chuyen-mon')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'chuyen-mon' })
  async getChuyenMon(): Promise<any> {
    return await this.commonService.getChuyenMon();
  }

  @Get('doi-tuong')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'doi-tuong' })
  async getDoiTuong(): Promise<any> {
    return await this.commonService.getDoiTuong();
  }

  @Get('status-vl')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Status Viec Lam' })
  async getStatusVieclam(): Promise<any> {
    return await this.commonService.getStatusVieclam();
  }

  @Get('gd-vl')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Tình trạng Việc làm | Giao dịch việc làm' })
  async getGdVieclam(): Promise<any> {
    return await this.commonService.getGdVieclam();
  }

  @Get('loai-vl')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'loai Viec Lam' })
  async getLoaiVieclam(): Promise<any> {
    return await this.commonService.getLoaiVieclam();
  }

  @Get('lam-cong')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Lam Cong An Luong' })
  async getLamCong(): Promise<any> {
    return await this.commonService.getLamCong();
  }

  @Get('tro-cap')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Huong Tro Cap' })
  async getTroCap(): Promise<any> {
    return await this.commonService.getTroCap();
  }

  @Get('Nkt')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Ngành Kinh Tế' })
  async getNKt(): Promise<any> {
    return await this.commonService.getNKt();
  }

  @Get('vt-vl')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Vị thế việc làm' })
  async getVithevieclam(): Promise<any> {
    return await this.commonService.getVithevieclam();
  }

  @Get('loai-dn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Loại hình doanh nghiệp' })
  async getLoaihinhDn(): Promise<any> {
    return await this.commonService.getLoaihinhDn();
  }

  @Get('loai-tn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Loại Thất nghiệp' })
  async getLoaiThatnghiep(): Promise<any> {
    return await this.commonService.getLoaiThatnghiep();
  }

  @Get('tg-tn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thời gian Thất nghiệp' })
  async getTgThatnghiep(): Promise<any> {
    return await this.commonService.getTgThatnghiep();
  }

  @Get('bac-dt')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Bac Dao Tao cap 2' })
  async getTbDmBacDaoTaoC2(): Promise<any> {
    return await this.commonService.getTbDmBacDaoTaoC2();
  }

  @Get('nghe-cv')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Nghề công việc' })
  async getTblDmNgheXkld(): Promise<any> {
    return await this.commonService.getTblDmNgheXkld();
  }

  @Get('td-nn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Trình độ ngoại ngữ' })
  async gettblDmNgoaiNguDaoTao(): Promise<any> {
    return await this.commonService.gettblDmNgoaiNguDaoTao();
  }

  @Get('chuyen-nganh')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Chuyên ngành đào tạo || Bậc đào tạo cấp 3' })
  async getDmBacDaoTaoC3(): Promise<any> {
    return await this.commonService.getDmBacDaoTaoC3();
  }

  @Get('tuyen-dung')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Nhu Cau Tuyen Dung' })
  async getTuyenDung(): Promise<any> {
    return await this.commonService.getTuyenDung();
  }
  @Get('tai-nan')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Tinh Trang Tai Nan' })
  async getTainanTt(): Promise<any> {
    return await this.commonService.getTainanTt();
  }

  @Get('KCN')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Khu Cong Nghiep' })
  async getKhuCongNghiep(): Promise<any> {
    return await this.commonService.getKhuCongNghiep();
  }
  @Post('KCN')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm Khu Cong Nghiep' })
  async addDmChucDanh(
    @Body() model: KhuCongnghiepDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.commonService.addKCN(filteredModel, Author);
  }

  @Put('KCN')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Sửa Khu Cong Nghiep' })
  async editDmChucDanh(
    @Query('id') id: number,
    @Body() model: KhuCongnghiepDto,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(model);
    return await this.commonService.editKCN(id, filteredModel, Author);
  }

  @Delete('KCN')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá Khu Cong Nghiep' })
  async deleteDmChucDanh(@Query('id') id: number): Promise<any> {
    return await this.commonService.deleteKCN(id);
  }

  @Get('tg-hd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thoi gian hoat dong' })
  async getThoiGianHoatDong(): Promise<any> {
    return await this.commonService.getThoiGianHoatDong();
  }

  @Get('lydo-bd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Lý do nghỉ việc | Lý do biến động' })
  async getLydoNghiviec(): Promise<any> {
    return await this.commonService.getLydoNghiviec();
  }

  @Get('tinhtrang-hd')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Tình trạng hợp đồng' })
  async getTTHopdong(): Promise<any> {
    return await this.commonService.getTTHopdong();
  }

  @Get('do-tuoi')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Độ tuổi' })
  async getDotuoi(): Promise<any> {
    return await this.commonService.getDotuoi();
  }

  @Get('tinhthanh')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục tỉnh thành phố' })
  async getTinhTp(): Promise<any> {
    return await this.commonService.getTinhTp();
  }

  @Get('yc-gioitinh')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Yeu cau gioi tinh' })
  async getYcgioitinh(): Promise<any> {
    return await this.commonService.getYcgioitinh();
  }

  @Get('kieu-chapnoi')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Kiểu chắp nối' })
  async getKieuchapnoi(): Promise<any> {
    return await this.commonService.getKieuchapnoi();
  }

  @Get('kieu-ketqua')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục Kiểu Kết quả' })
  async getKieuketqua(): Promise<any> {
    return await this.commonService.getKieuketqua();
  }

  @Get('lop-nganhan')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Select Lớp ngắn hạn' })
  async getNgheDaotaoNH(): Promise<any> {
    return await this.commonService.getNgheDaotaoNH();
  }

  @Get('lop-socap')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Select Lớp Sơ cấp' })
  async getNgheDaotaoSC(): Promise<any> {
    return await this.commonService.getNgheDaotaoSC();
  }

  @Get('lop-trungcap')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Select Lớp Trung cấp' })
  async getNgheDaotaoTC(): Promise<any> {
    return await this.commonService.getNgheDaotaoTC();
  }

  @Get('lop-caodang')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Select Lớp Cao đẳng' })
  async getNgheDaotaoCD(): Promise<any> {
    return await this.commonService.getNgheDaotaoCD();
  }
  @Get('trangthaiDK')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Select Trạng thái đăng ký' })
  async getTrangthaiDk(): Promise<any> {
    return await this.commonService.getTrangthaiDk();
  }
  @Get('hon-nhan')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Select Trạng thái hon nhan' })
  async getTrangthaiHonNhan(): Promise<any> {
    return await this.commonService.getTrangthaiHonNhan();
  }
  @Get('loai-bantin')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Select Loại bản tin' })
  async getSelectLoaiBantin(): Promise<any> {
    return await this.commonService.getSelectLoaiBantin();
  }
  @Get('mau-baocao')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Select Mẫu kỳ báo cáo' })
  async getSelectMaubaocao(): Promise<any> {
    return await this.commonService.getSelectMaubaocao();
  }
  @Get('menu-dubao')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Select Menu dự báo' })
  async getMenudubao(): Promise<any> {
    return await this.commonService.getMenudubao();
  }
  @Get('nhom-tuoi')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Select Menu Nhóm tuổi' })
  async getSelectNhomtuoi(): Promise<any> {
    return await this.commonService.getSelectNhomtuoi();
  }
  @Get('hinhthuc-thamgia')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Select Menu Hình thức tham gia SGD' })
  async getMenuHinhthucthamgia(): Promise<any> {
    return await this.commonService.getMenuHinhthucthamgia();
  }
}
