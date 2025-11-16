import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { SearchBaseDto } from './common.dto';

// Danh mục dùng chung
// Kỹ năng nghề nghiệp
export class CreateDmkynangDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 4 })
  idkn: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, maxLength: 128 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class EditDmkynangDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, maxLength: 128 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
// Điều kiện làm việc
export class CreateDkLamviecDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 3 })
  id: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, maxLength: 50 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  rowid: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class EditDkLamviecDto {
  // @IsOptional()
  // @IsString()
  // @ApiProperty({ required: true, nullable: false, maxLength: 3 })
  // id: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, maxLength: 50 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  rowid: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
// Kinh nghiệm làm việc
export class CreateDmkinhnghiemDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 4 })
  id: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, maxLength: 128 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class EditDmkinhnghiemDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 4 })
  id: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, maxLength: 128 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
// Phuc loi xa hoi
export class CreateDmPhucloiDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 2 })
  id: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, maxLength: 50 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  rowid: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class EditDmPhucloiDto {
  // @IsOptional()
  // @IsString()
  // @ApiProperty({ required: true, nullable: false, maxLength: 2 })
  // id: string;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, maxLength: 50 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  rowid: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
// Hinh thuc lam viec
export class CreateDmHinhthucLamviecDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 2 })
  id: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, maxLength: 50 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class EditDmHinhthucLamviecDto {
  // @IsOptional()
  // @IsString()
  // @ApiProperty({ required: true, nullable: false, maxLength: 2 })
  // id: string;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, maxLength: 50 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
// 6. Mục đích làm việc
export class CreateDmMucdichLamviecDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 2 })
  id: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, maxLength: 50 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class EditDmMucdichLamviecDto {
  // @IsOptional()
  // @IsString()
  // @ApiProperty({ required: true, nullable: false, maxLength: 2 })
  // id: string;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, maxLength: 50 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
// 7. Hình thức tuyển dụng
export class CreateDmHinhthuctuyendungDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 2 })
  id: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, maxLength: 50 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class EditDmHinhthuctuyendungDto {
  // @IsOptional()
  // @IsString()
  // @ApiProperty({ required: true, nullable: false, maxLength: 2 })
  // id: string;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, maxLength: 50 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
// 8. Loại hợp đồng lao động
export class CreateDmLoaihdldDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 4 })
  id: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, maxLength: 128 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class EditDmLoaihdldDto {
  // @IsOptional()
  // @IsString()
  // @ApiProperty({ required: true, nullable: false, maxLength: 2 })
  // id: string;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, maxLength: 128 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class DmCaLamViecDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, maxLength: 50 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class DmMucLuongDto {
  //   @IsOptional()
  //   @IsString()
  //   @ApiProperty({ required: true, nullable: false, maxLength: 2 })
  //   idMucLuong: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, maxLength: 50 })
  tenMucLuong: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class EditPhongbanDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  tenphong: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  diachi: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 30 })
  dienthoai: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  email: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  lanhdao: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 15 })
  madonvi: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class CreatePhongbanDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 4 })
  maphong: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  tenphong: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  diachi: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 30 })
  dienthoai: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  email: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  lanhdao: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 15 })
  madonvi: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}

export class GetHSnhanvienDto extends SearchBaseDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true })
  maphong: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true })
  search: string;
}
export class CreateDmnhanvienDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 15 })
  manv: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  maphong: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, maxLength: 15 })
  mahoso: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, maxLength: 40 })
  holot: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, maxLength: 10 })
  ten: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 60 })
  bidanh: string;

  @IsOptional()
  @ApiProperty({ required: true, nullable: false })
  ngaysinh: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  noisinh: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  quequan: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 20 })
  gioitinh: string;

  @IsOptional()
  // @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  idtrinhdo: number | null;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  idngoaingu: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  idtinhoc: string;

  @IsOptional()
  // @IsNumber()
  @ApiProperty({ required: true, nullable: false })
  idchuyenmon: number;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  idhocvi: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 4 })
  idNhomDt: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  idchucvu: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  iddantoc: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  idtongiao: number;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  socmnd: string;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  ngaycap: Date | null;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  noicap: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  sobhxh: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  masothue: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  diachi: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 30 })
  dienthoai: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  email: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  sotruong: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  bangcapkhac: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  chungchikhac: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  uudiem: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  khuyetdiem: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  diachilienhe: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  kinhnghiem: string;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  ngayluuhs: string | null;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  lydoluuhs: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty()
  trangthai: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  ngaynhap: string | null;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  nguoinhap: string;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  ngaysua: string | null;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  nguoisua: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 15 })
  iddonvi: string | null;

  @IsOptional()
  @ApiProperty({
    type: 'string',
    format: 'binary',
    required: false,
    nullable: true,
  })
  avatar: any;

  // @IsOptional()
  // @IsString()
  // @ApiProperty({ maxLength: 51 })
  // hoten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  sott: number;
}
export class EditDmnhanvienDto {
  // @IsOptional()
  // @IsString()
  // @ApiProperty({ required: true, nullable: false, maxLength: 15 })
  // manv: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  maphong: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, maxLength: 15 })
  mahoso: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, maxLength: 40 })
  holot: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, maxLength: 10 })
  ten: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 60 })
  bidanh: string;

  @IsOptional()
  @ApiProperty({ required: true, nullable: false })
  ngaysinh: Date;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  noisinh: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  quequan: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 20 })
  gioitinh: string;

  @IsOptional()
  // @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  idtrinhdo: number | null;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 4 })
  idNhomDt: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  idngoaingu: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  idtinhoc: string;

  @IsOptional()
  // @IsNumber()
  @ApiProperty({ required: true, nullable: false })
  idchuyenmon: number;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  idhocvi: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  idchucvu: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  iddantoc: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  idtongiao: number;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  socmnd: string;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  ngaycap: Date | null;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  noicap: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  sobhxh: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  masothue: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  diachi: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 30 })
  dienthoai: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  email: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  sotruong: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  bangcapkhac: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  chungchikhac: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  uudiem: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  khuyetdiem: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  diachilienhe: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  kinhnghiem: string;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  ngayluuhs: Date | null;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  lydoluuhs: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty()
  trangthai: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  ngaynhap: Date | null;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  nguoinhap: string;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  ngaysua: Date | null;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  nguoisua: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 15 })
  iddonvi: string | null;

  @IsOptional()
  @ApiProperty({
    type: 'string',
    format: 'binary',
    required: false,
    nullable: true,
  })
  avatar: any;

  // @IsOptional()
  // @IsString()
  // @ApiProperty({ maxLength: 51 })
  // hoten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  sott: number;
}
export class CreateDmVithevieclamDto {
  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: true, nullable: false })
  id: number;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: true, maxLength: 50 })
  ten: string | null;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class EditDmVithevieclamDto {
  //     @IsOptional()
  //     @IsNumber()
  //     @ApiProperty({ required: true, nullable: false })
  //     id: number;
  // //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: true, maxLength: 50 })
  ten: string | null;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class CreateDmLoaiHinhNoilamviecDto {
  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: true, nullable: false })
  id: number;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: true, maxLength: 50 })
  ten: string | null;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class EditDmLoaiHinhNoilamviecDto {
  //     @IsOptional()
  //     @IsNumber()
  //     @ApiProperty({ required: true, nullable: false })
  //     id: number;
  // //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: true, maxLength: 50 })
  ten: string | null;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class CreateDmLoaiThatnghiepDto {
  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: true, nullable: false })
  id: number;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: true, maxLength: 50 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class EditDmLoaiThatnghiepDto {
  //     @IsOptional()
  //     @IsNumber()
  //     @ApiProperty({ required: true, nullable: false })
  //     id: number;
  // //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: true, maxLength: 50 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class CreateDmTgThatnghiepDto {
  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: true, nullable: false })
  id: number;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: true, maxLength: 50 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class EditDmTgThatnghiepDto {
  //     @IsOptional()
  //     @IsNumber()
  //     @ApiProperty({ required: true, nullable: false })
  //     id: number;
  // //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: true, maxLength: 50 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class CreateDmLoaiBhDto {
  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: true, nullable: false })
  id: number;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: true, maxLength: 50 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class EditDmLoaiBhDto {
  //     @IsOptional()
  //     @IsNumber()
  //     @ApiProperty({ required: true, nullable: false })
  //     id: number;
  // //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: true, maxLength: 50 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class CreateDmhocviDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 5 })
  ma: string;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: true, maxLength: 50 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  sott: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  show: boolean;
}
export class EditDmhocviDto {
  // @IsOptional()
  // @IsString()
  // @ApiProperty({ required: true, nullable: false, maxLength:5 })
  // ma: string;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: true, maxLength: 50 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  sott: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  show: boolean;
}
export class DmQuymoLdDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: true, maxLength: 50 })
  tenQuymo: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class CreateDmCapduyetDto {
  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: true, nullable: false })
  idCap: number;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: true, maxLength: 50 })
  ten: string;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  activate: boolean;
}
export class EditDmCapduyetDto {
  // @IsOptional()
  // @IsNumber()
  // @ApiProperty({ required: true, nullable: false })
  // idCap: number;
  // //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: true, maxLength: 50 })
  ten: string;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  activate: boolean;
}
