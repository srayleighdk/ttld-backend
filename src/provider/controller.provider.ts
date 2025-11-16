import { UserController } from 'src/controller/user.controller';
import { AuthController } from 'src/controller/auth.controller';
import { MenuController } from 'src/controller/menu.controller';
import { ExcelController } from 'src/controller/excel.controller';
import { DanhmucController } from 'src/controller/danhMuc.controller';
import { DanhmucBosungController } from 'src/controller/danhMucBs.controller';
import { TTTTController } from 'src/controller/thuthapTT.controller';
import { CommonController } from 'src/controller/common.controller';
import { NghiepVuController } from 'src/controller/nghiepvu.controller';
import { ChinhSachLuongController } from 'src/controller/chinh-sach-luong.controller';
import { BangtinTTLDController } from 'src/controller/bangtinttld.controller';
import { HosoUvController } from 'src/controller/tblHoSoUngVien/hoso-uv.controller';
import { VeTinhController } from 'src/controller/bhtnVeTinh/vetinh.controller';
import { StatusDgController } from 'src/controller/statusDg.controller';
import { NguyenNhanThatNghiepController } from 'src/controller/nguyenNhanThatNghiep.controller';
import { BhtnKhoadaotaoController } from 'src/controller/bhtnKhoadaotao.controller';

export const controllerProvider = [
  UserController,
  AuthController,
  MenuController,
  ExcelController,
  DanhmucController,
  DanhmucBosungController,
  TTTTController,
  NghiepVuController,
  CommonController,
  ChinhSachLuongController,
  BangtinTTLDController,
  HosoUvController,
  VeTinhController,
  StatusDgController,
  NguyenNhanThatNghiepController,
  BhtnKhoadaotaoController,
];
