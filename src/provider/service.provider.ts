// import { APP_GUARD } from '@nestjs/core';
// import { ThrottlerGuard } from '@nestjs/throttler';
import { AuthService } from 'src/service/auth.service';
import { BangtinTTLDService } from 'src/service/bangtin.service';
import { ChinhSachLuongService } from 'src/service/chinh-sach-luong.service';
import { CommonService } from 'src/service/common.service';
import { DanhMucService } from 'src/service/danhMuc.service';
import { DanhMucBSService } from 'src/service/danhMucBS.service';
import { EncryptionService } from 'src/service/encrypt.service';
import { ExcelService } from 'src/service/excel.service';
import { MenuServices } from 'src/service/menu.service';
import { NghiepvuService } from 'src/service/nghiepvu.service';
import { PdfService } from 'src/service/pdf.service';
import { TTTTServices } from 'src/service/thuthapTT.service';
import { UserService } from 'src/service/user.service';
import { HosoUvService } from 'src/service/tblHoSoUngVien/hoso-uv.service';
import { VeTinhService } from 'src/service/bhtnVeTinh/vetinh.service';
import { StatusDgService } from 'src/service/statusDg.service';
import { NguyenNhanThatNghiepService } from 'src/service/nguyenNhanThatNghiep.service';
import { BhtnKhoadaotaoService } from 'src/service/bhtnKhoadaotao.service';
// import { FunctionalService } from 'src/service/functional.service';

export const serviceProvider = [
  // {
  //   provide: APP_GUARD,
  //   useClass: ThrottlerGuard,
  // },
  UserService,
  AuthService,
  MenuServices,
  ExcelService,
  DanhMucService,
  DanhMucBSService,
  CommonService,
  TTTTServices,
  EncryptionService,
  NghiepvuService,
  ChinhSachLuongService,
  BangtinTTLDService,
  PdfService,
  HosoUvService,
  VeTinhService,
  StatusDgService,
  NguyenNhanThatNghiepService,
  BhtnKhoadaotaoService,
];
