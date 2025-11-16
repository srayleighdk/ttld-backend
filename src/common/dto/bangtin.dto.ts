import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class EditBangtinnoiboCVLDto {
  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: true })
  idGroup: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  matk: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  noidung: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  donvi: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  isHeader: boolean | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  ghichu: string | null;
}

export class EditBangtinTinhDto {
  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: true })
  idBantin: string;

  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: true })
  id: number;

  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: true })
  idNhom: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  chitieu: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  donvi: string | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 2',
    type: Number,
    example: 1234567890123456.78,
  })
  series01: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 2',
    type: Number,
    example: 1234567890123456.78,
  })
  series02: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 2',
    type: Number,
    example: 1234567890123456.78,
  })
  series03: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 2',
    type: Number,
    example: 1234567890123456.78,
  })
  series04: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 2',
    type: Number,
    example: 1234567890123456.78,
  })
  series05: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    default: true,
  })
  status: boolean;
}

export class EditCauhinhBangtinTinhDto {
  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: true })
  id: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  chitieu: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  donvitinh: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, default: true })
  status: boolean;
}

export class getBangtinTinhDto {
  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  idky: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  thoigian: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  mau: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  nambaocao: number;
}

export class getCauhinhBangtinTinhDto {
  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  idNhom: string;
}

export class getM04TTLDDto {
  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  matinh: string;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  tuthang: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  denthang: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  nam: number;
}

export class CreateMau04TTLDDto {
  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  soBaocao: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  ngaybaocao: string | Date | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  tenBaocao: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 1000 })
  noinhan: string | null;

  @ApiProperty({ required: true, nullable: false })
  thangbaocao: number;

  @ApiProperty({ required: true, nullable: false })
  nambaocao: number;

  @ApiProperty({ required: false, nullable: true, default: 0 })
  displayOrder: number;

  @ApiProperty({ required: false, nullable: true, default: true })
  status: boolean;

  @ApiProperty({ required: true, nullable: false, maxLength: 2 })
  matinh: string;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  duyetCapphong: boolean | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tenLanhdaoPhong: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  duyettrungtam: boolean | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tenLanhdaoTrungtam: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  duyetQuanly: boolean | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tenQuanlyPhong: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  duyetcapso: boolean | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tenLanhdaoSo: string | null;
}

export class getBangtinTinhChitietDto {
  @IsOptional()
  @ApiProperty({ required: true, nullable: false })
  idBantin: string;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  idNhom: string;
}

export class getDulieuDansoDto {
  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  namGoc: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  namThongke: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  namDubao: number;
}

export class getDulieuKTXHDto {
  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  namGoc: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  namThongke: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  namDubao: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  idNhom: number;
}

export class EditBangtinTinhListDto {
  @ApiProperty({ required: true, nullable: false, maxLength: 20 })
  maso: string;

  @ApiProperty({ required: true, nullable: false })
  idky: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, default: 1 })
  quy: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, default: 1 })
  thang: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, default: 2024 })
  nam: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, default: 1 })
  idDot: number;

  @ApiProperty({ required: true, nullable: false, default: 1 })
  idLoaiBantin: number;

  @ApiProperty({ required: true, nullable: false, maxLength: 15 })
  madonvi: string;

  @ApiProperty({ required: false, nullable: true, default: new Date() })
  ngay: string;

  @IsOptional()
  @ApiProperty({ required: true, nullable: false, maxLength: 255 })
  tieude: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 500 })
  fileLink: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, default: true })
  status: boolean;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  checkByBanBt: boolean | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 15 })
  maTbbt: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  checkByVt: boolean | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 15 })
  maVt: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  checkByTp: boolean | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 15 })
  maTp: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  checkByTbt: boolean | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 15 })
  maTbt: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  phathanh: boolean | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 90 })
  namQuyThang: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 500 })
  ghichu: string | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  tongLd: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  tongcung: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  tongcau: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  tongcungDtn: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  tongcauDtn: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    default: new Date().getFullYear(),
  })
  namgoc: number;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    default: new Date().getFullYear(),
  })
  namDb: number;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    default: new Date().getFullYear(),
  })
  namTk: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  imgWeb: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  luotxem: number | null;
}

export class EditCocaudansoDto {
  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  tongdanso: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  dansoNam: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  dansoNu: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  thanhthi: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  nongthon: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  dansoLd: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 2',
    type: Number,
    example: 1234567890123456.78,
  })
  dansoTgld: number | null;
}

export class PrmCocaudansoDto {
  @IsOptional()
  @ApiProperty({ required: true, nullable: false, maxLength: 5 })
  maHuyen: string;

  @IsOptional()
  @ApiProperty({ required: true, nullable: false, maxLength: 4 })
  nam: number;
}

export class PrmDulieudansoB1Dto {
  @IsOptional()
  @ApiProperty({ required: true, nullable: false })
  idNhomtuoi: number;

  @IsOptional()
  @ApiProperty({ required: true, nullable: false, maxLength: 4 })
  nam: number;
}

export class PrmDulieudansoB2Dto {
  @IsOptional()
  @ApiProperty({ required: true, nullable: false, maxLength: 2 })
  matinh: string;

  @IsOptional()
  @ApiProperty({ required: true, nullable: false, maxLength: 4 })
  nam: number;
}

export class PrmDulieudansoB3Dto {
  @IsOptional()
  @ApiProperty({ required: true, nullable: false })
  idNhomtuoi: number;

  @IsOptional()
  @ApiProperty({ required: true, nullable: false, maxLength: 4 })
  nam: number;
}

export class PrmDulieudansoB4Dto {
  @IsOptional()
  @ApiProperty({ required: true, nullable: false })
  idGiotinh: number;

  @IsOptional()
  @ApiProperty({ required: true, nullable: false })
  idNhomtuoi: number;
}

export class PrmDulieudansoB8Dto {
  @IsOptional()
  @ApiProperty({ required: true, nullable: false })
  nam: number;

  @IsOptional()
  @ApiProperty({ required: true, nullable: false })
  idNhomtuoi: number;
}

export class PrmTysuatsinhTFRDto {
  @IsOptional()
  @ApiProperty({ required: true, nullable: false })
  thutu: number;
}

export class PrmDulieudansoB5Dto {
  @IsOptional()
  @ApiProperty({ required: true, nullable: false })
  nam: number;

  @IsOptional()
  @ApiProperty({ required: true, nullable: false })
  idNhomtuoi: number;
}

export class PrmDulieudansoB10Dto {
  @IsOptional()
  @ApiProperty({ required: true, nullable: false })
  nam: number;
}

export class PrmDulieudansoB9Dto {
  @ApiProperty({ required: true, nullable: false })
  nam: number;

  @ApiProperty({ required: true, nullable: false })
  idNhomtuoi: number;
}

export class PrmDubaoLLLDDto {
  @ApiProperty({ required: true, nullable: false })
  nam: number;

  @ApiProperty({ required: true, nullable: false })
  matinh: string;
}

export class PrmChitieuKTXHDto {
  @ApiProperty({ required: true, nullable: false })
  nam: number;

  @ApiProperty({ required: true, nullable: false })
  idNhom: number;

  @ApiProperty({ required: true, nullable: false })
  idChitieu: number;
}

export class PrmMau04TTLDChitietDto {
  @ApiProperty({ required: true, nullable: false })
  id: number;

  @ApiProperty({ required: true, nullable: false })
  idBaocao: string;
}

export class EditMau04TTLDChitietDto {
  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  groupLevel: number | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 10 })
  thutuLama: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  chitieu: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  donvitinh: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  kytruoc: number | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  kybaocao: number | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  isHeader: boolean | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  isItalic: boolean | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  status: boolean | null;
}

export class EditDulieudansoB1Dto {
  @IsOptional()
  @ApiProperty({ required: true, nullable: false })
  thutu: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  matinh: string;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  tongso: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  tongNam: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  tongNu: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  thanhthi: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 2',
    type: Number,
    example: 1234567890123456.78,
  })
  nongthon: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 2',
    type: Number,
    example: 123456789012345678,
  })
  tongLd: number | null;
}

export class EditDulieudansoB2Dto {
  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  tongso: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  tongNam: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  tongNu: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 4',
    type: Number,
    example: 12345678901234.5678,
  })
  tyleTt: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 4',
    type: Number,
    example: 12345678901234.5678,
  })
  tyleNt: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 4',
    type: Number,
    example: 12345678901234.5678,
  })
  tyleLd: number | null;
}

export class EditDulieudansoB3Dto {
  @IsOptional()
  @ApiProperty({ required: true, nullable: false })
  thutu: number;

  @IsOptional()
  @ApiProperty({ required: true, nullable: false, maxLength: 2 })
  matinh: string;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  tongso: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  tongNam: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  tongNu: number | null;
}

export class EditDulieudansoB4Dto {
  @ApiProperty({ required: true, nullable: false })
  matinh: string;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  tuNam: number | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  denNam: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 5',
    type: Number,
    example: 1234567890123.45678,
  })
  mx: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 5',
    type: Number,
    example: 1234567890123.45678,
  })
  qx: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  lx: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  dx: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  lxn: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 5',
    type: Number,
    example: 1234567890123.45678,
  })
  ex: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 4',
    type: Number,
    example: 12345678901234.5678,
  })
  px: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 5',
    type: Number,
    example: 1234567890123.45678,
  })
  xs: number | null;
}

export class EditDulieudansoB8Dto {
  @ApiProperty({ required: true, nullable: false })
  matinh: string;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 5',
    type: Number,
    example: 1234567890123.45678,
  })
  fxPlus5: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 4',
    type: Number,
    example: 12345678901234.5678,
  })
  asfra: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 4',
    type: Number,
    example: 12345678901234.5678,
  })
  soTreEm: number | null;
}

export class EditTysuatsinhTFRDto {
  @ApiProperty({ required: true, nullable: false })
  matinh: string;

  @IsOptional()
  @ApiProperty({ required: true, nullable: false })
  tuNam: number;

  @IsOptional()
  @ApiProperty({ required: true, nullable: false })
  denNam: number;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 4',
    type: Number,
    example: 12345678901234.5678,
  })
  tfr: number | null;

  @IsOptional()
  @ApiProperty({ required: true, nullable: false })
  mohinh: number;
}

export class EditDulieudansoB5Dto {
  @ApiProperty({ required: true, nullable: false })
  thutu: number;

  @ApiProperty({ required: true, nullable: false, maxLength: 2 })
  matinh: string;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  dsNamgoc: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 4',
    type: Number,
    example: 12345678901234.5678,
  })
  xsSong: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  dsChung: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  dsNam: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  dsNu: number | null;
}

export class EditDulieudansoB10Dto {
  @ApiProperty({ required: true, nullable: false })
  thutu: number;

  @ApiProperty({ required: true, nullable: false, maxLength: 2 })
  matinh: string;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 2',
    type: Number,
    example: 1234567890123456.78,
  })
  nhapcu: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 2',
    type: Number,
    example: 1234567890123456.78,
  })
  xuatcu: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 2',
    type: Number,
    example: 1234567890123456.78,
  })
  dicu: number | null;
}

export class EditDulieudansoB9Dto {
  @ApiProperty({ required: true, nullable: false })
  thutu: number;

  @ApiProperty({ required: true, nullable: false, maxLength: 2 })
  matinh: string;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  dsChung: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  dsNam: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  dsNu: number | null;
}

export class EditDubaoLLLDDto {
  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  tongDs: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  tongDsld: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  tongLlld: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 4',
    type: Number,
    example: 12345678901234.5678,
  })
  tyleDnt: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 4',
    type: Number,
    example: 12345678901234.5678,
  })
  tyleDtntgld: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  tongcauLc: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 4',
    type: Number,
    example: 12345678901234.5678,
  })
  tlCauV: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  rgdp: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 4',
    type: Number,
    example: 12345678901234.5678,
  })
  tgdp: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 3',
    type: Number,
    example: 123456789012345.678,
  })
  nsldw: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 4',
    type: Number,
    example: 12345678901234.5678,
  })
  tocdoTld: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 6',
    type: Number,
    example: 123456789012.345678,
  })
  tongcungLd: number | null;
}

export class EditChitieuKTXHDto {
  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  chitieu: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  donvi: string | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 2',
    type: Number,
    example: 1234567890123456.78,
  })
  tongso: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 2',
    type: Number,
    example: 1234567890123456.78,
  })
  gtdaunam: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 2',
    type: Number,
    example: 1234567890123456.78,
  })
  gtcuoinam: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 4',
    type: Number,
    example: 12345678901234.5678,
  })
  tyleGdp: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 4',
    type: Number,
    example: 12345678901234.5678,
  })
  tyledaunam: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 4',
    type: Number,
    example: 12345678901234.5678,
  })
  tylecuoinam: number | null;

  @IsOptional()
  @ApiProperty({
    required: false,
    nullable: true,
    default: true,
  })
  status: boolean;
}
