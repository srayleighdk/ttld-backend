// import { SearchBaseDto } from './common.dto';
import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  // IsEnum,
  // IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { SearchBaseDto } from './common.dto';
// import { TblDmHinhThucDoanhNghiep } from 'src/entity/sql/TblDmHinhThucDoanhNghiep.entity';
// import { TblHoSoUngVien } from 'src/entity/sql/TblHoSoUngVien.entity';
import { Type } from 'class-transformer';

export class DateFilterDto extends SearchBaseDto {
  @ApiProperty({ required: false })
  @IsOptional()
  yearFrom: string | Date;

  @ApiProperty({ required: false })
  @IsOptional()
  yearTo: string | Date;
}
export class M01aPliDto extends SearchBaseDto {
  @ApiProperty({ required: false })
  @IsOptional()
  yearFrom: string | Date;

  @ApiProperty({ required: false })
  @IsOptional()
  yearTo: string | Date;

  @ApiProperty({ required: false })
  @IsOptional()
  idphieu: string;
}
export class SoCungM01TT11Dto extends SearchBaseDto {
  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  maTinh: string;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  maHuyen: string;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  maXa: string;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  maThon: string;

  @ApiProperty({ required: false })
  @IsOptional()
  yearFrom: string | Date;

  @ApiProperty({ required: false })
  @IsOptional()
  yearTo: string | Date;
}
export class DatesFilterDto extends SearchBaseDto {
  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  dateFrom: string | Date;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  dateTo: string | Date;
}
export class Mau01TT11Dto extends SearchBaseDto {
  @ApiProperty({ required: false })
  @IsOptional()
  dateFrom: string;

  @ApiProperty({ required: false })
  @IsOptional()
  dateTo: string;
}

export class editKqthnvDto {
  @ApiProperty({ required: true })
  idphieu: string;

  @ApiProperty({ required: true })
  id: string;

  @ApiProperty({ required: false, maxLength: 255 })
  chitieu: string | null;

  @ApiProperty({ required: false, maxLength: 50 })
  donvi: string | null;

  @ApiProperty({ required: false, nullable: true })
  kehoach: number;

  @ApiProperty({ required: false, nullable: true })
  kytruoc: number;

  @ApiProperty({ required: false, nullable: true })
  kybaocao: number;

  @ApiProperty({ required: false, nullable: true })
  status: boolean | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 10 })
  thutu: string | null;
}
export class Mau02TT01Dto extends SearchBaseDto {
  @ApiProperty({ required: false })
  @IsOptional()
  dateFrom: string;

  @ApiProperty({ required: false })
  @IsOptional()
  dateTo: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  @IsOptional()
  matinh: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  @IsOptional()
  mahuyen: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 8 })
  @IsOptional()
  maxa: string;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  dieuKien: boolean;
}
export class Mau02TT11Dto extends DateFilterDto {
  @ApiProperty({ required: false })
  @IsOptional()
  id: string;

  @ApiProperty({ required: false })
  @IsOptional()
  iduv: string;

  @ApiProperty({ required: false })
  @IsOptional()
  limit: number;

  @ApiProperty({ required: false })
  @IsOptional()
  page: number;
}

export class LdnnDto extends SearchBaseDto {
  @ApiProperty({ required: false })
  @IsOptional()
  maTinh: string;

  @ApiProperty({ required: false })
  @IsOptional()
  yearFrom: string | Date;

  @ApiProperty({ required: false })
  @IsOptional()
  yearTo: string | Date;
}

export class yearFilterDto {
  @ApiProperty({ required: false })
  @IsOptional()
  year: string;
}
export class BaocaoHDDto {
  @ApiProperty({ required: true, nullable: false })
  @IsOptional()
  kybaocao: number;

  @ApiProperty({ required: true, nullable: false })
  @IsOptional()
  option: number;
}

export class addBaocaoHDDto {
  @ApiProperty({ required: true, nullable: false, maxLength: 20 })
  maphieu: string;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  ngay: string | Date;

  @ApiProperty({ required: true, nullable: false })
  thang: number;

  @ApiProperty({ required: true, nullable: false })
  nam: number;

  @ApiProperty({ required: true, nullable: false })
  kybaocao: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  tieude: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 500 })
  @IsOptional()
  noinhan: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  thongtinchung: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  ketquathuthap: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  ketquakhac: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  danhgia: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  dexuatkienNghi: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  status: boolean;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  @IsOptional()
  userDuyetTp: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  ngayduyetTp: string | Date | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  @IsOptional()
  userDuyetLd: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  ngayduyetLd: string | Date | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  @IsOptional()
  userDuyetSo: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  ngayduyetSo: string | Date | null;

  @ApiProperty({ required: true, nullable: false })
  isLocked: boolean;

  // @OneToMany(() => TblM05Info, (tblM05Info) => tblM05Info.idphieu2)
  // tblM05Infos: TblM05Info[];

  // @OneToMany(() => TblM05solieu, (tblM05solieu) => tblM05solieu.idphieu2)
  // tblM05solieus: TblM05solieu[];
}

export class TainanLdDto {
  @ApiProperty({ required: false })
  @IsOptional()
  year: string;
}

export class BienDongDto {
  @ApiProperty({ required: false })
  @IsOptional()
  yearTo: number;

  @ApiProperty({ required: false })
  @IsOptional()
  status: number;

  @ApiProperty({ required: false })
  @IsOptional()
  search: string;

  // @ApiProperty({ required: false })
  // @IsOptional()
  // huyen: string;

  // @ApiProperty({ required: false })
  // @IsOptional()
  // xa: string;

  // @ApiProperty({ required: false })
  // @IsOptional()
  // thon: string;
}
export class BienDongListDto extends SearchBaseDto {
  @ApiProperty({ required: false })
  @IsOptional()
  id: string;
}

export class BiendongChitietDto {
  @ApiProperty({ required: true })
  @IsOptional()
  idphieu: string;
}

export class BiendongButtonDto {
  @ApiProperty({ required: true })
  @IsOptional()
  idphieu: string;
}

export class addBiendongChitietDto {
  @ApiProperty({ required: true, nullable: false })
  @IsOptional()
  idphieu: string;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  ngaylap: string | Date;

  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  @IsOptional()
  mucluongCu: number | null;

  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  @IsOptional()
  mucluongMoi: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idChucdanhCu: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idChucdanhMoi: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idBacHocCu: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idBacHocMoi: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idNganhCu: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idNganhMoi: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idLoaiDhldCu: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idLoaiDhldMoi: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  ghichu: string | null;

  @ApiProperty({ required: true, nullable: false })
  @IsOptional()
  status: boolean;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  displayOrder: number;
}
export class editBiendongButtonDto {
  @ApiProperty({ required: true, nullable: false })
  @IsOptional()
  idphieu: string;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  ngaylap: string | Date;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  @IsOptional()
  masoBhxh: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  @IsOptional()
  idLoaiDhld: string;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idTinhtrangHd: number;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  ngayThoiviec: string | Date;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idLydoNghi: number;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idLoaiBh: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  @IsOptional()
  idBacHoc: string;

  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  @IsOptional()
  mucluongCu: number | null;

  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  @IsOptional()
  mucluongMoi: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idChucdanhCu: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idChucdanhMoi: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idBacHocCu: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idBacHocMoi: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idNganhCu: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idNganhMoi: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idLoaiDhldCu: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idLoaiDhldMoi: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  ghichu: string | null;

  @ApiProperty({ required: true, nullable: false })
  @IsOptional()
  status: boolean;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  displayOrder: number;
}
export class DSNLDDto {
  @ApiProperty({ required: true, nullable: false, maxLength: 20 })
  maphieu: string;

  @ApiProperty({ required: false, nullable: true })
  ngaylap: string | Date | null;

  @ApiProperty({ required: true, nullable: false })
  iduv: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 255 })
  hoten: string;

  @ApiProperty({ required: false, nullable: true })
  ngaysinh: string | Date | null;

  @ApiProperty({ required: true, nullable: false })
  idGioitinh: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  soCmnd: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  masoBhxh: string | null;

  @ApiProperty({ required: false, nullable: true })
  idDantoc: number | null;

  @ApiProperty({ required: false, nullable: true })
  idTongiao: number | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 2 })
  matinhHk: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 5 })
  mahuyenHk: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 8 })
  maxaHk: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  diachiHk: string | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 2 })
  matinhTt: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 5 })
  mahuyenTt: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 8 })
  maxaTt: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  diachiTt: string | null;

  @ApiProperty({ required: true, nullable: false })
  iddoituong: number;

  @ApiProperty({ required: false, nullable: true })
  chkTantat: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  idTantat: number | null;

  @ApiProperty({ required: false, nullable: true })
  chkHongheo: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkHocanngheo: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  thuhoidat: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  cocongcm: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  dantocts: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  idDantocts: number | null;

  @ApiProperty({ required: false, nullable: true })
  idhocvan: number | null;

  @ApiProperty({ required: false, nullable: true })
  idBacHoc: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 3 })
  idChuyennganh: string | null;

  @ApiProperty({ required: false, nullable: true })
  idNganh: number | null;

  @ApiProperty({ required: false, nullable: true })
  chkCovieclam: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkThatnghiep: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkKhongthamgia: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkDihoc: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkHuutri: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkNoitro: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkKhuyettat: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkKhac: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  idVithevieclam: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  viecdanglam: string;

  @ApiProperty({ required: false, nullable: true })
  idLoaiBh: number | null;

  @ApiProperty({ required: false, nullable: true })
  chkHopdongLd: boolean | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  idLoaiHd: string | null;

  @ApiProperty({ required: false, nullable: true })
  thoigianHd: string | Date | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  noilamviec: string | null;

  @ApiProperty({ required: false, nullable: true })
  idLoaiHinhNoilamviec: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 3 })
  idLoaihinhDn: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  diachiNoilamviec: string | null;

  @ApiProperty({ required: false, nullable: true })
  idLoaithatnghiep: number | null;

  @ApiProperty({ required: false, nullable: true })
  idTgThatnghiep: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  ghichu: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tenNguoiViet: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 30 })
  dienthoai: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  email: string | null;

  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  mahoGd: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  status: boolean;
}

export class GetHoGdDto {
  @ApiProperty({ required: false })
  @IsOptional()
  type: number;

  @ApiProperty({ required: false })
  @IsOptional()
  yearFrom: number;

  @ApiProperty({ required: false })
  @IsOptional()
  yearTo: number;

  @ApiProperty({ required: false })
  @IsOptional()
  maTinh: string;

  @ApiProperty({ required: false })
  @IsOptional()
  maHuyen: string;

  @ApiProperty({ required: false })
  @IsOptional()
  maXa: string;

  @ApiProperty({ required: false })
  @IsOptional()
  thonbuon: string;
}
export class GetTvHoGdDto {
  @ApiProperty({ required: false })
  @IsOptional()
  id: string;

  // @ApiProperty({ required: false })
  // @IsOptional()
  // yearFrom: number;

  // @ApiProperty({ required: false })
  // @IsOptional()
  // yearTo: number;

  // @ApiProperty({ required: false })
  // @IsOptional()
  // tinh: string;

  // @ApiProperty({ required: false })
  // @IsOptional()
  // huyen: string;

  // @ApiProperty({ required: false })
  // @IsOptional()
  // xa: string;

  // @ApiProperty({ required: false })
  // @IsOptional()
  // thon: string;
}
export class AddTvHoGdDto {
  @ApiProperty({
    required: true,
    nullable: false,
    maxLength: 20,
  })
  maho: string;

  @ApiProperty({ nullable: false, default: new Date() })
  ngayGhiso: string | Date;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false })
  iduv: string | null;

  @ApiProperty({ nullable: false, maxLength: 12 })
  code: string;

  @ApiProperty({ nullable: false, maxLength: 50 })
  hoten: string;

  @ApiProperty({ nullable: false })
  ngaysinh: string | Date;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false, maxLength: 20 })
  soCccd: string | null;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false })
  ngaycap: string | Date | null;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false, maxLength: 20 })
  masothue: string | null;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  diachi: string | null;

  @ApiProperty({ nullable: false })
  idDantoc: number;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false })
  idTongiao: number | null;

  @ApiProperty({ nullable: false })
  idGioitinh: number;

  @ApiProperty({ nullable: false })
  idQuanhe: number;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false })
  cao: number | null;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false })
  nang: number | null;

  @ApiProperty({ nullable: true, required: false })
  chkTTdihoc: boolean;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false })
  idCaphoc: number | null;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false })
  idGdpt: number | null;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false })
  idTdHocvan: number | null;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false, maxLength: 4 })
  idBachoc: string | null;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false })
  idchuyenmon: number | null;

  @ApiProperty({ nullable: true, required: false })
  chkBhyt: boolean;

  @ApiProperty({ nullable: true, required: false })
  chkInternet: boolean;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false })
  idDoituong: number | null;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false })
  idStatusVieclam: number | null;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false })
  idLoaiVieclam: number | null;

  @ApiProperty({ nullable: true, required: false })
  chkHdld: boolean;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false })
  idLamconganluong: number | null;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false })
  idHuongtrocap: number | null;

  @ApiProperty({ nullable: true, required: false })
  chkbenhHn: boolean;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  congviecdanglam: string | null;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  tencoquan: string | null;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false, maxLength: 4 })
  idNkt: string | null;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false })
  idVithevieclam: number | null;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false, maxLength: 3 })
  idLoaihinhDn: string | null;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false })
  idLoaithatnghiep: number | null;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false })
  idTGthatnghiep: number | null;

  @ApiProperty({ nullable: true, required: false })
  chkKhongthamgia: boolean;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  nguyennhan: string | null;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  ghichu: string | null;

  @ApiProperty({ nullable: true, required: false })
  displayOrder: number;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false })
  idBiendong: number | null;

  @ApiProperty({ nullable: true, required: false })
  status: boolean;

  @IsOptional()
  @ApiProperty({ nullable: true, required: false, maxLength: 4 })
  tagName: string | null;
}
export class EditTvHoGdDto {
  @ApiProperty({ required: true, nullable: false, default: new Date() })
  ngayGhiso: string | Date;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  iduv: string | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 12 })
  code: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 50 })
  hoten: string;

  @ApiProperty({ required: true, nullable: false })
  ngaysinh: string | Date;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  soCccd: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  ngaycap: string | Date | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  masothue: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  diachi: string | null;

  @ApiProperty({ required: true, nullable: false })
  idDantoc: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  idTongiao: number | null;

  @ApiProperty({ required: true, nullable: false })
  idGioitinh: number;

  @ApiProperty({ required: true, nullable: false })
  idQuanhe: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  cao: number | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  nang: number | null;

  @ApiProperty({ required: false, nullable: true })
  chkTTdihoc: boolean;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  idCaphoc: number | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  idGdpt: number | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  idTdHocvan: number | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  idBachoc: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  idchuyenmon: number | null;

  @ApiProperty({ required: false, nullable: true })
  chkBhyt: boolean;

  @ApiProperty({ required: false, nullable: true })
  chkInternet: boolean;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  idDoituong: number | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  idStatusVieclam: number | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  idLoaiVieclam: number | null;

  @ApiProperty({ required: false, nullable: true })
  chkHdld: boolean;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  idLamconganluong: number | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  idHuongtrocap: number | null;

  @ApiProperty({ required: false, nullable: true })
  chkbenhHn: boolean;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  congviecdanglam: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  tencoquan: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  idNkt: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  idVithevieclam: number | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 3 })
  idLoaihinhDn: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  idLoaithatnghiep: number | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  idTGthatnghiep: number | null;

  @ApiProperty({ required: false, nullable: true })
  chkKhongthamgia: boolean;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  nguyennhan: string | null;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  ghichu: string | null;

  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  idBiendong: number | null;

  @ApiProperty({ required: false, nullable: true })
  status: boolean;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  tagName: string | null;
}

export class AddDmHogiadinhDto {
  @ApiProperty({
    required: true,
    uniqueItems: true,
    nullable: false,
    maxLength: 20,
  })
  maho: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 12 })
  code: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  soHk: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  soKt3: string | null;

  @ApiProperty({ required: false, nullable: true })
  nam: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 10 })
  soQuyen: string | null;

  @ApiProperty({ required: false, nullable: true })
  iduv: string | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 50 })
  tenchuho: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 2 })
  matinh: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 5 })
  maHuyen: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 8 })
  maXa: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 12 })
  maThon: string;

  @ApiProperty({ required: false, maxLength: 50 })
  thonbuon: string | '';

  @ApiProperty({ required: true, nullable: false, maxLength: 255 })
  diachi: string;

  @ApiProperty({ required: false, nullable: false })
  ngaysinh: string | Date | null;

  @ApiProperty({ required: false, nullable: true })
  idGioitinh: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  soCccd: string | null;

  @ApiProperty({ required: false, nullable: true })
  ngaycap: string | Date | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  masothue: string | null;

  @ApiProperty({ required: true, nullable: false })
  idDantoc: number;

  @ApiProperty({ required: true, nullable: false })
  idTongiao: number;

  @ApiProperty({ required: true, nullable: false })
  idKhuvuc: number;

  @ApiProperty({ required: true, nullable: false })
  zoneId: number;

  @ApiProperty({ required: true, nullable: false })
  idPhanloai: number;

  @ApiProperty({ required: true, nullable: false })
  sothanhvien: number;

  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @ApiProperty({ required: false, nullable: true })
  idBiendong: number | null;

  @ApiProperty({ required: false, nullable: true })
  status: boolean;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  filePath: any;
}

export class EditDmHogiadinhDto {
  // @ApiProperty({
  //   maxLength: 20,
  //   required: false,
  // })
  // maho: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 12 })
  code: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  soHk: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  soKt3: string | null;

  @ApiProperty({ required: false, nullable: true })
  nam: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 10 })
  soQuyen: string | null;

  @ApiProperty({ required: false, nullable: true })
  iduv: string | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 50 })
  tenchuho: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 2 })
  matinh: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 5 })
  maHuyen: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 8 })
  maXa: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 12 })
  maThon: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 50 })
  thonbuon: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 255 })
  diachi: string;

  @ApiProperty({ required: false, nullable: false })
  ngaysinh: string | Date | null;

  @ApiProperty({ required: false, nullable: true })
  idGioitinh: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  soCccd: string | null;

  @ApiProperty({ required: false, nullable: true })
  ngaycap: string | Date | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  masothue: string | null;

  @ApiProperty({ required: true, nullable: false })
  idDantoc: number;

  @ApiProperty({ required: true, nullable: false })
  idTongiao: number;

  @ApiProperty({ required: true, nullable: false })
  idKhuvuc: number;

  @ApiProperty({ required: true, nullable: false })
  zoneId: number;

  @ApiProperty({ required: true, nullable: false })
  idPhanloai: number;

  @ApiProperty({ required: true, nullable: false })
  sothanhvien: number;

  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @ApiProperty({ required: false, nullable: true })
  idBiendong: number | null;

  @ApiProperty({ required: false, nullable: true })
  status: boolean;

  @ApiProperty({ required: false, nullable: true })
  filePath: any;
}

export class Mau02Tt11Dto {
  @ApiProperty({ required: true, nullable: false, maxLength: 20 })
  maphieu: string;

  @ApiProperty({ required: false, nullable: true })
  ngaylap: string | Date | null;

  @ApiProperty({ required: true, nullable: false })
  iduv: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 255 })
  hoten: string;

  @ApiProperty({ required: false, nullable: true })
  ngaysinh: string | Date | null;

  @ApiProperty({ required: true, nullable: false })
  idGioitinh: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  soCmnd: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  masoBhxh: string | null;

  @ApiProperty({ required: false, nullable: true })
  idDantoc: number | null;

  @ApiProperty({ required: false, nullable: true })
  idTongiao: number | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 2 })
  matinhHk: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 5 })
  mahuyenHk: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 8 })
  maxaHk: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  diachiHk: string | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 2 })
  matinhTt: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 5 })
  mahuyenTt: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 8 })
  maxaTt: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  diachiTt: string | null;

  // @ApiProperty({ required: true, nullable: false })
  // iddoituong: number;

  // @ApiProperty({ required: false, nullable: true })
  // chkTantat: boolean | null;

  // @ApiProperty({ required: false, nullable: true })
  // idTantat: number | null;

  // @ApiProperty({ required: false, nullable: true })
  // chkHongheo: boolean | null;

  // @ApiProperty({ required: false, nullable: true })
  // chkHocanngheo: boolean | null;

  // @ApiProperty({ required: false, nullable: true })
  // thuhoidat: boolean | null;

  // @ApiProperty({ required: false, nullable: true })
  // cocongcm: boolean | null;

  // @ApiProperty({ required: false, nullable: true })
  // dantocts: boolean | null;

  // @ApiProperty({ required: false, nullable: true })
  // idDantocts: number | null;

  @ApiProperty({ required: false, nullable: true })
  idhocvan: number | null;

  @ApiProperty({ required: false, nullable: true })
  idBacHoc: string | null;

  @ApiProperty({ required: true, nullable: false })
  idChuyenmon: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  idBacHocKhac: string | null;

  @ApiProperty({ required: true, nullable: false })
  idChuyenmonKhac: number;

  @ApiProperty({ required: true, nullable: false, maxLength: 255 })
  trinhdok1: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 255 })
  trinhdok2: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  kynangnghe: string | null;

  @ApiProperty({ required: false, nullable: true })
  backynang: number | null;

  @ApiProperty({ required: false, nullable: true })
  idNndt1: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  idTdnn1: string | null;

  @ApiProperty({ required: false, nullable: true })
  mucNn1: number | null;

  @ApiProperty({ required: false, nullable: true })
  idNndt2: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  idTdnn2: string | null;

  @ApiProperty({ required: false, nullable: true })
  mucNn2: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  idTdth: string | null;

  @ApiProperty({ required: false, nullable: true })
  mucTh: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  idKynang: string | null;

  @ApiProperty({ required: false, nullable: true })
  chkGt: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkNs: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkNhom: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkGs: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkKhac: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTtr: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTh: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkDl: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPb: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkQltg: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTu: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkApl: boolean | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  kynangkhac: string | null;

  @ApiProperty({ required: false, nullable: true })
  kinhnghiemLv: string | null;

  @ApiProperty({ required: false, nullable: true })
  lvNuocngoai: boolean | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  lvNuocngoaitai: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 3 })
  idLhdn: string | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 255 })
  tenVv: string;

  @ApiProperty({ required: true, nullable: false })
  motaCv: string;

  @ApiProperty({ required: false, nullable: true })
  nganhId: number | null;

  @ApiProperty({ required: false, nullable: true })
  level1: number | null;

  @ApiProperty({ required: false, nullable: true })
  level2: number | null;

  @ApiProperty({ required: false, nullable: true })
  level3: number | null;

  @ApiProperty({ required: false, nullable: true })
  level4: number | null;

  @ApiProperty({ required: false, nullable: true })
  idChucvu: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  idKinhnghiem: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  noiLvTinh1: string | null;

  @ApiProperty({ required: false, nullable: true })
  noiLvkcn1: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  noiLvTinh2: string | null;

  @ApiProperty({ required: false, nullable: true })
  noiLvkcn2: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  idLoaiDhld: string | null;

  @ApiProperty({ required: false, nullable: true })
  idCalamviec: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  idHinhthuc: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  idMucdich: string | null;

  @ApiProperty({ required: false, nullable: true })
  idMucluong: number | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl01: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl02: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl03: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl04: boolean | null;

  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678, // Example value fitting the precision and scale
  })
  tienPhucloi: number | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl05: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl06: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl07: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl08: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl09: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl10: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl11: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl12: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl13: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl14: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl15: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl16: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl17: boolean | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  phucloikhac: string | null;

  @ApiProperty({ required: false, nullable: true })
  chkNl1: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkNl2: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkNl3: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTl1: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTl2: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTl3: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkDl1: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkDl2: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkDl3: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkNn1: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkNn2: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkNn3: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkY01: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkY02: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTy1: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTy2: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTy3: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chk2T1: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chk2T2: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chk2T3: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chk2T4: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chk2T5: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  sslv1: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  sslv2: boolean | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  idHinhthucTd: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tenLienhe: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  email: string | null;

  @ApiProperty({ required: false, nullable: true })
  nhanSms: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  nhanEMail: boolean | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  hinhthuckhac: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tenNguoiViet: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  mahoGd: string | null;

  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  status: boolean;
  idphieu: any;
}

export class Mau02KnDto {
  @ApiProperty({ required: true, nullable: false })
  idphieu: string; // Only one idphieu is needed to link with TblMau02Tt11

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  tendonvi: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  chucvu: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  congviec: string | null;

  @ApiProperty({ required: false, nullable: true })
  tungay: string | Date | null;

  @ApiProperty({ required: false, nullable: true })
  denngay: string | Date | null;

  @ApiProperty({ required: false, nullable: true })
  status: boolean | null;
}

export class TbLdnnMau03Dto {
  @ApiProperty({ maxLength: 20, required: true, nullable: false })
  maphieu: string;

  @ApiProperty({ nullable: true, required: false })
  ngaylap: string | Date;

  @ApiProperty({ maxLength: 2, required: true, nullable: false })
  matinh: string;

  @ApiProperty({ required: true, nullable: false })
  iduv: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 255 })
  hoten: string;

  @ApiProperty({ required: true, nullable: false })
  idGioitinh: number;

  @ApiProperty({ required: false, nullable: true })
  ngaysinh: string | Date;

  @ApiProperty({ required: false, nullable: true })
  idQuocgia: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  soHochieu: string | null;

  @ApiProperty({ required: false, nullable: true })
  ngaycap: string | Date | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 4 })
  idBacHoc: string;

  @ApiProperty({ required: false, nullable: true })
  chungchi: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  daihoc: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  thacsi: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  tiensi: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chungchiHn: boolean | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 2 })
  idChuyenmonC2: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  sogiayphep: string | null;

  @ApiProperty({ required: false, nullable: true })
  ngaycapphep: string | Date | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  tentochuc: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  masoDn: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  diachi: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 3 })
  idLhdn: string | null;

  @ApiProperty({ required: true, nullable: false })
  idChucdanh: number;

  @ApiProperty({ required: true, nullable: false })
  chkNhaquanly: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkGiamdoc: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkChuyengia: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkLaodong: boolean | null;

  @ApiProperty({ required: true, nullable: false })
  idNghecongviec: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  idHinhthuclamviec: string | null;

  @ApiProperty({ required: false, nullable: true })
  chkThuchienHdld: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkChuyenNbdn: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkThoathuanHd: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPhichinhphu: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkQuanlydieuhanh: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkThuchiengoithau: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkHinhthucKhac: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  thoigiantungay: string | Date | null;

  @ApiProperty({ required: false, nullable: true })
  thoigiandenngay: string | Date | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  nguoithuthap: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  nguoicungcaptin: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 30 })
  dienthoai: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  email: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  ghichu: string | null;

  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @ApiProperty({ required: false, nullable: true })
  idDoanhnghiep: string | null;

  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}

export class addMau03ApliDto {
  @ApiProperty({ required: true, nullable: false, maxLength: 20 })
  idphieu: string;

  @ApiProperty({ required: false, nullable: true })
  ngaylap: string | Date | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 20 })
  madk: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 255 })
  tenCv: string | null;

  @ApiProperty({ required: false, nullable: true })
  motaCv: string | null;

  @ApiProperty({ required: false, nullable: true })
  soluong: number;

  @ApiProperty({ required: false, nullable: true })
  nganhId: number | null;

  @ApiProperty({ required: false, nullable: true })
  level1: number | null;

  @ApiProperty({ required: false, nullable: true })
  level2: number | null;

  @ApiProperty({ required: false, nullable: true })
  level3: number | null;

  @ApiProperty({ required: false, nullable: true })
  level4: number | null;

  @ApiProperty({ required: true, nullable: false })
  idChucvu: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  chucvukhac: string | null;

  @ApiProperty({ required: true, nullable: false })
  idhocvan: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  idBacHoc: string | null;

  @ApiProperty({ required: true, nullable: false })
  idngheDt: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  trinhdok1: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  trinhdok2: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  trinhdoNghe: string | null;

  @ApiProperty({ required: false, nullable: true })
  bacNghe: number | null;

  @ApiProperty({ required: false, nullable: true })
  idNndt1: number | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 5 })
  idTdnn1: string | null;

  @ApiProperty({ required: false, nullable: true })
  mucNn1: number | null;

  @ApiProperty({ required: false, nullable: true })
  idNndt2: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  idTdnn2: string | null;

  @ApiProperty({ required: false, nullable: true })
  mucNn2: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  idTdth: string | null;

  @ApiProperty({ required: false, nullable: true })
  mucTh: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  idKynang: string | null;

  @ApiProperty({ required: false, nullable: true })
  chkGt: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkNs: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkNhom: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkGs: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkKhac: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTtr: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTh: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkDl: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPb: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkQltg: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTu: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkApl: boolean | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  kynangkhac: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  idKinhnghiem: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  noiLvTinh: string | null;

  @ApiProperty({ required: false, nullable: true })
  noiLvkcn: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  idLoaiDhld: string | null;

  @ApiProperty({ required: false, nullable: true })
  idCalamviec: number | null;

  @ApiProperty({ required: false, nullable: true })
  idHinhthuc: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  idMucdich: string | null;

  @ApiProperty({ required: false, nullable: true })
  idMucluong: number;

  @ApiProperty({ required: false, nullable: true })
  chkPl01: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl02: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl03: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl04: boolean | null;

  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678, // Example value fitting the precision and scale
  })
  tienPhucloi: number | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl05: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl06: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl07: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl08: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl09: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl10: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl11: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl12: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl13: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl14: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl15: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl16: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl17: boolean | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  phucloikhac: string | null;

  @ApiProperty({ required: false, nullable: true })
  chkNl1: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkNl2: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkNl3: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTl1: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTl2: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTl3: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkDl1: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkDl2: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkDl3: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkNn1: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkNn2: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkNn3: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkY01: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkY02: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTy1: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTy2: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTy3: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chk2T1: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chk2T2: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chk2T3: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chk2T4: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chk2T5: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  idDoituong: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  idHinhthucTd: string | null;

  @ApiProperty({ required: false, nullable: true })
  thoihanTd: string | Date | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tenLienhe: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  chucvu: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  dienthoai: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  email: string | null;

  @ApiProperty({ required: false, nullable: true })
  nhanSms: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  nhanEMail: boolean | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  hinhthuckhac: string | null;

  @ApiProperty({ required: false, nullable: true })
  chkTuvan: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkGtvl: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkCuld: boolean | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  userName: string;

  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class editMau03ApliDto {
  // @ApiProperty({ required: true, nullable: false, maxLength: 20 })
  // idphieu: string;

  @ApiProperty({ required: false, nullable: true })
  ngaylap: string | Date | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 20 })
  madk: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 255 })
  tenCv: string | null;

  @ApiProperty({ required: false, nullable: true })
  motaCv: string | null;

  @ApiProperty({ required: false, nullable: true })
  soluong: number;

  @ApiProperty({ required: false, nullable: true })
  nganhId: number | null;

  @ApiProperty({ required: false, nullable: true })
  level1: number | null;

  @ApiProperty({ required: false, nullable: true })
  level2: number | null;

  @ApiProperty({ required: false, nullable: true })
  level3: number | null;

  @ApiProperty({ required: false, nullable: true })
  level4: number | null;

  @ApiProperty({ required: true, nullable: false })
  idChucvu: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  chucvukhac: string | null;

  @ApiProperty({ required: true, nullable: false })
  idhocvan: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  idBacHoc: string | null;

  @ApiProperty({ required: true, nullable: false })
  idngheDt: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  trinhdok1: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  trinhdok2: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  trinhdoNghe: string | null;

  @ApiProperty({ required: false, nullable: true })
  bacNghe: number | null;

  @ApiProperty({ required: false, nullable: true })
  idNndt1: number | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 5 })
  idTdnn1: string | null;

  @ApiProperty({ required: false, nullable: true })
  mucNn1: number | null;

  @ApiProperty({ required: false, nullable: true })
  idNndt2: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  idTdnn2: string | null;

  @ApiProperty({ required: false, nullable: true })
  mucNn2: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  idTdth: string | null;

  @ApiProperty({ required: false, nullable: true })
  mucTh: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  idKynang: string | null;

  @ApiProperty({ required: false, nullable: true })
  chkGt: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkNs: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkNhom: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkGs: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkKhac: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTtr: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTh: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkDl: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPb: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkQltg: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTu: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkApl: boolean | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  kynangkhac: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  idKinhnghiem: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  noiLvTinh: string | null;

  @ApiProperty({ required: false, nullable: true })
  noiLvkcn: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  idLoaiDhld: string | null;

  @ApiProperty({ required: false, nullable: true })
  idCalamviec: number | null;

  @ApiProperty({ required: false, nullable: true })
  idHinhthuc: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  idMucdich: string | null;

  @ApiProperty({ required: false, nullable: true })
  idMucluong: number;

  @ApiProperty({ required: false, nullable: true })
  chkPl01: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl02: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl03: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl04: boolean | null;

  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678, // Example value fitting the precision and scale
  })
  tienPhucloi: number | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl05: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl06: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl07: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl08: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl09: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl10: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl11: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl12: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl13: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl14: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl15: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl16: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkPl17: boolean | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  phucloikhac: string | null;

  @ApiProperty({ required: false, nullable: true })
  chkNl1: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkNl2: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkNl3: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTl1: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTl2: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTl3: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkDl1: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkDl2: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkDl3: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkNn1: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkNn2: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkNn3: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkY01: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkY02: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTy1: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTy2: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTy3: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chk2T1: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chk2T2: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chk2T3: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chk2T4: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chk2T5: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  idDoituong: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  idHinhthucTd: string | null;

  @ApiProperty({ required: false, nullable: true })
  thoihanTd: string | Date | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tenLienhe: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  chucvu: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  dienthoai: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  email: string | null;

  @ApiProperty({ required: false, nullable: true })
  nhanSms: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  nhanEMail: boolean | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  hinhthuckhac: string | null;

  @ApiProperty({ required: false, nullable: true })
  chkTuvan: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkGtvl: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkCuld: boolean | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  userName: string;

  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}

export class addMau03PliDto {
  @ApiProperty({ required: true, nullable: false, maxLength: 20 })
  idphieu: string;

  @ApiProperty({ required: false, nullable: true })
  ngaylap: string | Date | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 20 })
  madk: string;

  @ApiProperty({ required: true, nullable: false })
  idDoanhnghiep: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  idDn: string | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 255 })
  tenDn: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tenGd: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  masothue: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 3 })
  idLhdn: string | null;

  @ApiProperty({ required: false, nullable: true })
  matinh: string | null;

  @ApiProperty({ required: false, nullable: true })
  mahuyen: string | null;

  @ApiProperty({ required: false, nullable: true })
  maxa: string | null;

  @ApiProperty({ required: true, nullable: false })
  idKhuCn: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  diachiDn: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  idNkt: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  chkNl: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkCn: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkSxpp: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkVtkb: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTttt: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkBds: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkDvhc: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkYt: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkBbl: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkThue: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkKk: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkXd: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkCcn: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkDvlt: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTcnh: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkKhcn: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkGd: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkNt: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkHdxh: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkDv: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkHdqt: boolean | null;

  @ApiProperty({ required: true, nullable: false })
  idQuymo: number;

  @ApiProperty({ required: false, nullable: true })
  soluong: number;

  @ApiProperty({ required: false, nullable: true })
  ngaydky: string | Date;

  @ApiProperty({ required: false, nullable: true })
  chkTuvanCs: boolean;

  @ApiProperty({ required: false, nullable: true })
  chkTuvanVl: boolean;

  @ApiProperty({ required: false, nullable: true })
  chkTuvanDt: boolean;

  @ApiProperty({ required: false, nullable: true })
  chkDKy03A: boolean;

  @ApiProperty({ required: true, nullable: false, maxLength: 255 })
  dKyKhac: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tenLienhe: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  chucvu: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  dienthoai: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  email: string | null;

  @ApiProperty({ required: false, nullable: true })
  nhanSms: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  nhanEMail: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  hinhthuckhac: string | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 50 })
  userName: string;

  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class editMau03PliDto {
  // @ApiProperty({ required: true, nullable: false, maxLength: 20 })
  // idphieu: string;

  @ApiProperty({ required: false, nullable: true })
  ngaylap: string | Date | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 20 })
  madk: string;

  @ApiProperty({ required: true, nullable: false })
  idDoanhnghiep: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  idDn: string | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 255 })
  tenDn: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tenGd: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  masothue: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 3 })
  idLhdn: string | null;

  @ApiProperty({ required: false, nullable: true })
  matinh: string | null;

  @ApiProperty({ required: false, nullable: true })
  mahuyen: string | null;

  @ApiProperty({ required: false, nullable: true })
  maxa: string | null;

  @ApiProperty({ required: true, nullable: false })
  idKhuCn: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  diachiDn: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  idNkt: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  chkNl: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkCn: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkSxpp: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkVtkb: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTttt: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkBds: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkDvhc: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkYt: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkBbl: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkThue: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkKk: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkXd: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkCcn: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkDvlt: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTcnh: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkKhcn: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkGd: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkNt: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkHdxh: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkDv: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkHdqt: boolean | null;

  @ApiProperty({ required: true, nullable: false })
  idQuymo: number;

  @ApiProperty({ required: false, nullable: true })
  soluong: number;

  @ApiProperty({ required: false, nullable: true })
  ngaydky: string | Date;

  @ApiProperty({ required: false, nullable: true })
  chkTuvanCs: boolean;

  @ApiProperty({ required: false, nullable: true })
  chkTuvanVl: boolean;

  @ApiProperty({ required: false, nullable: true })
  chkTuvanDt: boolean;

  @ApiProperty({ required: false, nullable: true })
  chkDKy03A: boolean;

  @ApiProperty({ required: true, nullable: false, maxLength: 255 })
  dKyKhac: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tenLienhe: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  chucvu: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  dienthoai: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  email: string | null;

  @ApiProperty({ required: false, nullable: true })
  nhanSms: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  nhanEMail: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  hinhthuckhac: string | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 50 })
  userName: string;

  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}

export class GetNTDDto extends SearchBaseDto {
  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  ntdLoai: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idStatus: number;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  search: string;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  dateFrom: string | Date;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  dateTo: string | Date;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idUv: string;
}
export class addNTDDto {
  // @ApiProperty({ required: true, nullable: false })
  // idDoanhNghiep: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  username: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 128 })
  password: string | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 20 })
  ntdMadn: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  ntdTentat: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  ntdTen: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  imagePath: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  mst: string | null;

  @ApiProperty({ required: false, nullable: true })
  ntdSolaodong: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 500 })
  ntdGioithieu: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 500 })
  ntdThuockhucongnghiep: string | null;

  @ApiProperty({ required: false, nullable: true })
  ntdDiachithanhpho: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  ntdDiachihuyen: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 8 })
  ntdDiachixaphuong: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  ntdDiachichitiet: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 100 })
  ntdNguoilienhe: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 100 })
  ntdChucvu: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  ntdDienthoai: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  ntdFax: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  ntdEmail: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  ntdWebsite: string | null;

  @ApiProperty({ required: false, nullable: true })
  ntdDuyet: boolean;

  @ApiProperty({ required: false, nullable: true })
  ntdTopblock: boolean;

  @ApiProperty({ required: false, nullable: true, maxLength: 30 })
  ntdQuocgia: string | null;

  @ApiProperty({ required: false, nullable: true })
  ntdNamthanhlap: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  ntdLinhvuchoatdong: string | null;

  @ApiProperty({ required: false, nullable: true })
  ntdhtNlh: boolean;

  @ApiProperty({ required: false, nullable: true })
  ntdhtTelephone: boolean;

  @ApiProperty({ required: false, nullable: true })
  ntdhtWeb: boolean;

  @ApiProperty({ required: false, nullable: true })
  ntdhtFax: boolean;

  @ApiProperty({ required: false, nullable: true })
  ntdhtEmail: boolean;

  @ApiProperty({ required: false, nullable: true })
  ntdhtAddress: boolean;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  ntdId: string | null;

  @ApiProperty({ required: false, nullable: true })
  newsletterSubscription: boolean;

  @ApiProperty({ required: false, nullable: true })
  jobsletterSubscription: boolean;

  @ApiProperty({ required: false, nullable: true })
  ntdLoai: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 9 })
  nongThonThanhThi: string | null;

  @ApiProperty({ required: false, nullable: true })
  idnongThonThanhThi: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 3 })
  idLoaiHinhDoanhNghiep: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  idNganhKinhTe: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  ntdHinhthucdoanhnghiep: number;

  @ApiProperty({ required: false, nullable: true })
  idThoiGianHoatDong: number | null;

  @ApiProperty({ required: true, nullable: false })
  idStatus: number;

  @ApiProperty({ required: true, nullable: false })
  displayOrder: number;
  idQuocGia: any;
}

export class editNTDDto {
  // @ApiProperty({ required: true, nullable: false })
  // idDoanhNghiep: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  username: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 32 })
  password: string | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 20 })
  ntdMadn: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  ntdTentat: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  ntdTen: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  imagePath: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  mst: string | null;

  @ApiProperty({ required: false, nullable: true })
  ntdSolaodong: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 500 })
  ntdGioithieu: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 500 })
  ntdThuockhucongnghiep: string | null;

  @ApiProperty({ required: false, nullable: true })
  ntdDiachithanhpho: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  ntdDiachihuyen: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 8 })
  ntdDiachixaphuong: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  ntdDiachichitiet: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 100 })
  ntdNguoilienhe: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 100 })
  ntdChucvu: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  ntdDienthoai: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  ntdFax: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  ntdEmail: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  ntdWebsite: string | null;

  @ApiProperty({ required: false, nullable: true })
  ntdDuyet: boolean;

  @ApiProperty({ required: false, nullable: true })
  ntdTopblock: boolean;

  @ApiProperty({ required: false, nullable: true, maxLength: 30 })
  ntdQuocgia: string | null;

  @ApiProperty({ required: false, nullable: true })
  ntdNamthanhlap: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  ntdLinhvuchoatdong: string | null;

  @ApiProperty({ required: false, nullable: true })
  ntdhtNlh: boolean;

  @ApiProperty({ required: false, nullable: true })
  ntdhtTelephone: boolean;

  @ApiProperty({ required: false, nullable: true })
  ntdhtWeb: boolean;

  @ApiProperty({ required: false, nullable: true })
  ntdhtFax: boolean;

  @ApiProperty({ required: false, nullable: true })
  ntdhtEmail: boolean;

  @ApiProperty({ required: false, nullable: true })
  ntdhtAddress: boolean;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  ntdId: string | null;

  @ApiProperty({ required: false, nullable: true })
  newsletterSubscription: boolean;

  @ApiProperty({ required: false, nullable: true })
  jobsletterSubscription: boolean;

  @ApiProperty({ required: false, nullable: true })
  ntdLoai: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 9 })
  nongThonThanhThi: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 3 })
  idLoaiHinhDoanhNghiep: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  idNganhKinhTe: string | null;

  @ApiProperty({ required: false, nullable: true })
  idThoiGianHoatDong: number | null;

  @ApiProperty({ required: true, nullable: false })
  idStatus: number;

  @ApiProperty({ required: true, nullable: false })
  displayOrder: number;
  idDoanhNghiep: any;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  ntdHinhthucdoanhnghiep: number;
  idQuocGia: any;
}

export class NCLDM011TT11Dto {
  @ApiProperty({ required: true, nullable: false, maxLength: 20 })
  @IsOptional()
  madk: string;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  ngaylap: string | Date;

  @ApiProperty({ required: true, nullable: false, maxLength: 20 })
  @IsOptional()
  idDoanhnghiep: string;

  @ApiProperty({ required: true, nullable: true, maxLength: 50 })
  @IsOptional()
  idDn: string | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 255 })
  @IsOptional()
  tenDn: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 50 })
  @IsOptional()
  tenGd: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 3 })
  @IsOptional()
  idLhdn: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  diachiDn: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  @IsOptional()
  idNkt: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkNl: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkCn: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkSxpp: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkVtkb: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkTttt: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkBds: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkDvhc: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkYt: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkBbl: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkThue: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkKk: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkXd: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkCcn: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkDvlt: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkTcnh: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkKhcn: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkGd: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkNt: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkHdxh: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkDv: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkHdqt: boolean | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  tenCv: string;

  @ApiProperty({ required: true, nullable: false })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  soluong: number;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  motaCv: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  nganhId: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  level1: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  level2: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  level3: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  level4: number | null;

  @ApiProperty({ required: true, nullable: false })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  idChucvu: number;

  @ApiProperty({ required: true, nullable: false })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  idhocvan: number;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idBacHoc: string | null;

  @ApiProperty({ required: true, nullable: false })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  idngheDt: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  trinhdok1: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  trinhdok2: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  trinhdoNghe: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  bacNghe: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  idNndt1: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  @IsOptional()
  idTdnn1: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  mucNn1: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  idNndt2: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  @IsOptional()
  idTdnn2: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  mucNn2: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  @IsOptional()
  idTdth: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  mucTh: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  @IsOptional()
  idTinhockhac: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  mucThKhac: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  @IsOptional()
  idKynang: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkGt: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkNs: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkNhom: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkGs: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkKhac: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkTtr: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkTh: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkDl: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkPb: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkQltg: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkTu: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkApl: boolean | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  @IsOptional()
  kynangkhac: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  @IsOptional()
  idKinhnghiem: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  @IsOptional()
  noiLvTinh: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  noiLvkcn: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  @IsOptional()
  idLoaiDhld: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  idCalamviec: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  @IsOptional()
  idHinhthuc: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  @IsOptional()
  idMucdich: string | null;

  @ApiProperty({ required: true, nullable: false })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  idMucluong: number;

  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678, // Example value fitting the precision and scale
  })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  tienluong: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkPl01: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkPl02: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkPl03: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkPl04: boolean | null;

  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678, // Example value fitting the precision and scale
  })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  tienPhucloi: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkPl05: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkPl06: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkPl07: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkPl08: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkPl09: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkPl10: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkPl11: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkPl12: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkPl13: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkPl14: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkPl15: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkPl16: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkPl17: boolean | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  @IsOptional()
  phucloikhac: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkNl1: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkNl2: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkNl3: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkTl1: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkTl2: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkTl3: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkDl1: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkDl2: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkDl3: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkNn1: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkNn2: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkNn3: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkY01: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkY02: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkTy1: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkTy2: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkTy3: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chk2T1: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chk2T2: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chk2T3: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chk2T4: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chk2T5: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  idDoituong: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  @IsOptional()
  idHinhthucTd: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  thoihanTd: string | Date | null;

  @ApiProperty({ required: true, nullable: false })
  @IsOptional()
  isDenKhiTuyenXong: boolean;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  @IsOptional()
  tenLienhe: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  @IsOptional()
  chucvu: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  @IsOptional()
  dienthoai: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  email: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  nhanSms: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  nhanEMail: boolean | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  hinhthuckhac: string | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 50 })
  @IsOptional()
  userName: string;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  displayOrder: number;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  status: boolean;

  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  @IsOptional()
  matinh: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  @IsOptional()
  mahuyen: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 82 })
  @IsOptional()
  maxa: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  idKhuCn: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idTuyenDung: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  idDoTuoi: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  idYcgt: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  quyenloi: string | null;
}
export class addNCLDM02TT01Dto {
  @ApiProperty({ required: true, nullable: false, maxLength: 20 })
  @IsOptional()
  madk: string;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  ngaylap: string | Date;

  @ApiProperty({ required: true, nullable: false, maxLength: 20 })
  @IsOptional()
  idDoanhnghiep: string;

  @ApiProperty({ required: true, nullable: true, maxLength: 50 })
  @IsOptional()
  masoDn: string | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 255 })
  @IsOptional()
  tenDn: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 50 })
  @IsOptional()
  tenGd: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 3 })
  @IsOptional()
  idLhdn: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idKhuCn: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  diachiDn: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  @IsOptional()
  idNkt: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkNl: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkCn: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkSxpp: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkVtkb: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkTttt: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkBds: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkDvhc: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkYt: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkBbl: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkThue: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkKk: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkXd: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkCcn: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkDvlt: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkTcnh: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkKhcn: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkGd: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkNt: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkHdxh: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkDv: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  chkHdqt: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  sanphamchinh: string | null;

  @ApiProperty({ required: true, nullable: false })
  @IsOptional()
  idQuymo: number;

  @ApiProperty({ required: true, nullable: false })
  @IsOptional()
  socantuyen6t: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  @IsOptional()
  nguoithuthap: string | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 50 })
  @IsOptional()
  nguoicungcaptin: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 30 })
  @IsOptional()
  dienthoai: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  email: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  status: boolean;

  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  @IsOptional()
  matinh: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  @IsOptional()
  mahuyen: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 8 })
  @IsOptional()
  maxa: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idM01T11: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  displayOrder: number;
}
export class UpdateFamilyInfoDto {
  @IsNumber()
  id: number;

  @IsString()
  textInfo: string;

  @IsBoolean()
  checkOk: boolean;

  @IsBoolean()
  checkOption: boolean;

  @IsBoolean()
  isheader: boolean;
}

export class M28BiendongDto {
  @ApiProperty({ required: true, nullable: false, maxLength: 20 })
  maphieu: string;

  @ApiProperty({ required: true, nullable: false })
  idUv: string;

  @ApiProperty({ required: true, nullable: false })
  idDn: string;

  @ApiProperty({ required: true, nullable: false })
  ngaylap: string | Date;

  @ApiProperty({ required: true, nullable: false })
  ngaysinh: string | Date;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  masoBhxh: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  idBacHoc: string | null;

  @ApiProperty({ required: false, nullable: true })
  chkCnktKhongBang: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkCcn3thang: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkCcnSocap: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkTrungcap: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkCaodang: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  chkDaihocSdh: boolean | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  idLoaiDhld: string | null;

  @ApiProperty({ required: false, nullable: true })
  ngayHdld: string | Date;

  @ApiProperty({ required: false, nullable: true })
  ngayHieuluc: string | Date;

  @ApiProperty({ required: true, nullable: false })
  idTinhtrangHd: number;

  @ApiProperty({ required: true, nullable: false })
  idChucdanh: number;

  @ApiProperty({ required: true, nullable: false })
  idLoaiBh: number;

  @ApiProperty({ required: false, nullable: true })
  ngayBaohiem: string | Date;

  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678, // Example value fitting the precision and scale
  })
  mucluongchinh: number | null;

  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678, // Example value fitting the precision and scale
  })
  mucluongBhtn: number | null;

  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 2',
    type: Number,
    example: 1234567890123456.78, // Example value fitting the precision and scale
  })
  thoigianBhtn: number | null;

  @ApiProperty({ required: false, nullable: true })
  chkNhanvienmoi: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  ngayBatdau: string | Date;

  @ApiProperty({ required: false, nullable: true })
  ngayThoiviec: string | Date;

  @ApiProperty({ required: true, nullable: false })
  idLydoNghi: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  ghichu: string | null;

  @ApiProperty({ required: false, nullable: true })
  startDate: string | Date | null;

  @ApiProperty({ required: false, nullable: true })
  endDate: string | Date | null;

  @ApiProperty({ required: false, nullable: true })
  idphieu03: string | null;

  @ApiProperty({ required: false, nullable: true })
  status: boolean;

  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;
}

export class DKNLDM01PLIDto {
  @ApiProperty({ nullable: true, required: false })
  idM02T11: string | null;

  @ApiProperty({ nullable: true, required: false })
  ngaylap: string | Date;

  @ApiProperty({ nullable: false, required: true, maxLength: 20 })
  maphieu: string;

  @ApiProperty({ nullable: false, required: true })
  iduv: string;

  @ApiProperty({ nullable: false, required: true, maxLength: 255 })
  hoten: string;

  @ApiProperty({ nullable: true, required: false, maxLength: 20 })
  soCmnd: string | null;

  @ApiProperty({ nullable: true, required: false })
  ngaysinh: string | Date | null;

  @ApiProperty({ nullable: false, required: true })
  idGioitinh: number;

  @ApiProperty({ nullable: true, required: false })
  idDantoc: number | null;

  @ApiProperty({ nullable: true, required: false })
  idTongiao: number | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 2 })
  matinhHk: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 5 })
  mahuyenHk: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 8 })
  maxaHk: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  diachiHk: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 2 })
  matinhTt: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 5 })
  mahuyenTt: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 8 })
  maxaTt: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  diachiTt: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 50 })
  tenLienhe: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 50 })
  dienthoai: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  email: string | null;

  @ApiProperty({ nullable: true, required: false })
  idDoituong: number | null;

  @ApiProperty({ nullable: false, required: true })
  idhocvan: number;

  @ApiProperty({ nullable: true, required: false, maxLength: 4 })
  idBacHoc: string | null;

  @ApiProperty({ nullable: false, required: true })
  idChuyenmon: number;

  @ApiProperty({ nullable: true, required: false, maxLength: 4 })
  idBacHocKhac: string | null;

  @ApiProperty({ nullable: false, required: true })
  idChuyenmonKhac: number;

  @ApiProperty({ nullable: false, required: true, maxLength: 255 })
  trinhdok1: string;

  @ApiProperty({ nullable: false, required: true, maxLength: 255 })
  trinhdok2: string;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  kynangnghe: string | null;

  @ApiProperty({ nullable: true, required: false })
  backynang: number | null;

  @ApiProperty({ nullable: true, required: false })
  idNndt1: number | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 5 })
  idTdnn1: string | null;

  @ApiProperty({ nullable: true, required: false })
  mucNn1: number | null;

  @ApiProperty({ nullable: true, required: false })
  idNndt2: number | null;

  @ApiProperty({ nullable: true, required: false })
  idTdnn2: string | null;

  @ApiProperty({ nullable: true, required: false })
  mucNn2: number | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 5 })
  idTdth: string | null;

  @ApiProperty({ nullable: true, required: false })
  mucTh: number | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 4 })
  idKynang: string | null;

  @ApiProperty({ nullable: true, required: false })
  chkGt: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  chkNs: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  chkNhom: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  chkGs: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  chkKhac: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  chkTtr: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  chkTh: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  chkDl: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  chkPb: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  chkQltg: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  chkTu: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  chkApl: boolean | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 50 })
  kynangkhac: string | null;

  @ApiProperty({ nullable: true, required: false })
  kinhnghiemLv: string | null;

  @ApiProperty({ nullable: true, required: false })
  lvNuocngoai: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  idQuocgia: number | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  lvNuocngoaitai: string | null;

  @ApiProperty({ nullable: true, required: false })
  chkTuvanCs: boolean;

  @ApiProperty({ nullable: true, required: false })
  chkTuvanVl: boolean;

  @ApiProperty({ nullable: true, required: false })
  chkTuvanDt: boolean;

  @ApiProperty({ nullable: true, required: false })
  chkDKy01A: boolean;

  @ApiProperty({ nullable: false, required: true, maxLength: 255 })
  dKyKhac: string;

  @ApiProperty({ nullable: true, required: false })
  displayOrder: number;

  @ApiProperty({ nullable: true, required: false, maxLength: 20 })
  mahoGd: string | null;

  @ApiProperty({ nullable: true, required: false })
  status: boolean;
}
export class DKNLDM01PLIKNsDto {
  // @ApiProperty({ nullable: false, required: true })
  // id: number;

  @ApiProperty({ nullable: false, required: true })
  idphieu: string;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  tendonvi: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 50 })
  chucvu: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  congviec: string | null;

  @ApiProperty({ nullable: true, required: false })
  tungay: string | Date | null;

  @ApiProperty({ nullable: true, required: false })
  denngay: string | Date | null;

  @ApiProperty({ nullable: true, required: false })
  status: boolean | null;
}
export class editDKNLDM01PLIKNsDto {
  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  tendonvi: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 50 })
  chucvu: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  congviec: string | null;

  @ApiProperty({ nullable: true, required: false })
  tungay: string | Date | null;

  @ApiProperty({ nullable: true, required: false })
  denngay: string | Date | null;

  @ApiProperty({ nullable: true, required: false })
  status: boolean | null;
}

export class getKnsM01PliDto {
  @ApiProperty({ nullable: false, required: true })
  idphieu: string;
}

export class DKTTM02PLIDto {
  @ApiProperty({ nullable: false, required: true })
  idphieu: string;

  @ApiProperty({ nullable: true, required: false })
  ngaylap: string | Date;

  @ApiProperty({ nullable: false, required: true, maxLength: 20 })
  maso: string;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  noiden: string | null;

  @ApiProperty({ nullable: true, required: false })
  soluong: number;

  @ApiProperty({ nullable: true, required: false, maxLength: 50 })
  daidien: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  diachiLh: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 50 })
  dienthoai: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  email: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  tenLienkhac: string | null;

  @ApiProperty({ nullable: true, required: false })
  chkTuvanCs: boolean;

  @ApiProperty({ nullable: true, required: false })
  chkTuvanVl: boolean;

  @ApiProperty({ nullable: true, required: false })
  chkTuvanDt: boolean;

  @ApiProperty({ nullable: true, required: false })
  chkTuvankhac: boolean;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  dKyKhac: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  thoigianDk: string | null;

  @ApiProperty({ nullable: false, required: true, maxLength: 50 })
  userName: string;

  @ApiProperty({ nullable: true, required: false })
  displayOrder: number;

  @ApiProperty({ nullable: true, required: false })
  status: boolean;
}
export class editDKTTM02PLIDto {
  @ApiProperty({ nullable: true, required: false })
  ngaylap: string | Date;

  @ApiProperty({ nullable: false, required: true, maxLength: 20 })
  maso: string;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  noiden: string | null;

  @ApiProperty({ nullable: true, required: false })
  soluong: number;

  @ApiProperty({ nullable: true, required: false, maxLength: 50 })
  daidien: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  diachiLh: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 50 })
  dienthoai: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  email: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  tenLienkhac: string | null;

  @ApiProperty({ nullable: true, required: false })
  chkTuvanCs: boolean;

  @ApiProperty({ nullable: true, required: false })
  chkTuvanVl: boolean;

  @ApiProperty({ nullable: true, required: false })
  chkTuvanDt: boolean;

  @ApiProperty({ nullable: true, required: false })
  chkTuvankhac: boolean;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  dKyKhac: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  thoigianDk: string | null;

  @ApiProperty({ nullable: false, required: true, maxLength: 50 })
  userName: string;

  @ApiProperty({ nullable: true, required: false })
  displayOrder: number;

  @ApiProperty({ nullable: true, required: false })
  status: boolean;
}

export class DKTVLM01aPLIDto {
  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  ngaylap: string | Date;

  @ApiProperty({ nullable: false, required: true, maxLength: 20 })
  @IsOptional()
  maphieu: string;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  @IsOptional()
  vieclamMm: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 3 })
  @IsOptional()
  idLhdn: string | null;

  @ApiProperty({ nullable: false, required: true, maxLength: 255 })
  @IsOptional()
  tenCv: string;

  @ApiProperty({ nullable: false, required: true })
  @IsOptional()
  motaCv: string;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  nganhId: number | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  level1: number | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  level2: number | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  level3: number | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  level4: number | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  idChucvu: number | null;

  @ApiProperty({ nullable: false, required: true, maxLength: 255 })
  @IsOptional()
  chucvukhac: string;

  @ApiProperty({ nullable: true, required: false, maxLength: 4 })
  @IsOptional()
  idKinhnghiem: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 2 })
  @IsOptional()
  noiLvTinh1: string | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  noiLvkcn1: number | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 2 })
  @IsOptional()
  noiLvTinh2: string | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  noiLvkcn2: number | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 4 })
  @IsOptional()
  idLoaiDhld: string | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  idCalamviec: number | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 2 })
  @IsOptional()
  idHinhthuc: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 2 })
  @IsOptional()
  idMucdich: string | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  idMucluong: number | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkPl01: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkPl02: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkPl03: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkPl04: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  tienPhucloi: number | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkPl05: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkPl06: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkPl07: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkPl08: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkPl09: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkPl10: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkPl11: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkPl12: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkPl13: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkPl14: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkPl15: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkPl16: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkPl17: boolean | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 50 })
  @IsOptional()
  phucloikhac: string | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkNl1: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkNl2: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkNl3: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkTl1: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkTl2: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkTl3: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkDl1: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkDl2: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkDl3: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkNn1: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkNn2: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkNn3: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkY01: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkY02: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkTy1: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkTy2: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chkTy3: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chk2T1: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chk2T2: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chk2T3: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chk2T4: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  chk2T5: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  sslv1: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  sslv2: number | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 2 })
  @IsOptional()
  idHinhthucTd: string | null;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  displayOrder: number;

  @ApiProperty({ nullable: true, required: false })
  @IsOptional()
  status: boolean;
}
export class Mau01cungTT01Dto {
  @ApiProperty({ nullable: false, required: true, maxLength: 20 })
  @IsOptional()
  maphieu: string;

  @ApiProperty({ nullable: true, required: false })
  ngaylap: string | Date;

  @ApiProperty({ nullable: false, required: true })
  iduv: string;

  @ApiProperty({ nullable: false, required: true, maxLength: 255 })
  hoten: string;

  @ApiProperty({ nullable: true, required: false })
  ngaysinh: string | Date | null;

  @ApiProperty({ nullable: false, required: true })
  idGioitinh: number;

  @ApiProperty({ nullable: true, required: false, maxLength: 20 })
  soCmnd: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 20 })
  masoBhxh: string | null;

  @ApiProperty({ nullable: true, required: false })
  idDantoc: number | null;

  @ApiProperty({ nullable: true, required: false })
  idTongiao: number | null;

  @ApiProperty({ nullable: false, required: true, maxLength: 2 })
  matinhHk: string;

  @ApiProperty({ nullable: false, required: true, maxLength: 5 })
  mahuyenHk: string;

  @ApiProperty({ nullable: false, required: true, maxLength: 8 })
  maxaHk: string;

  @ApiProperty({ nullable: true, required: false, maxLength: 50 })
  sonhaHk: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  diachiHk: string | null;

  @ApiProperty({ nullable: false, required: true, maxLength: 2 })
  matinhTt: string;

  @ApiProperty({ nullable: false, required: true, maxLength: 5 })
  mahuyenTt: string;

  @ApiProperty({ nullable: false, required: true, maxLength: 8 })
  maxaTt: string;

  @ApiProperty({ nullable: true, required: false, maxLength: 50 })
  sonhaTt: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  diachiTt: string | null;

  @ApiProperty({ nullable: false, required: true })
  iddoituong: number;

  @ApiProperty({ nullable: true, required: false })
  chkTantat: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  idTantat: number | null;

  @ApiProperty({ nullable: true, required: false })
  chkHongheo: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  chkHocanngheo: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  dantocts: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  idDantocts: number | null;

  @ApiProperty({ nullable: true, required: false })
  idhocvan: number | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 4 })
  idBacHoc: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 4 })
  idChuyennganhdt: string | null;

  @ApiProperty({ nullable: true, required: false })
  idNganhnghe: number | null;

  @ApiProperty({ nullable: true, required: false })
  chkCovieclam: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  chkThatnghiep: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  chkKhongthamgia: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  chkDihoc: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  chkHuutri: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  chkNoitro: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  chkKhuyettat: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  chkKhac: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  idVithevieclam: number | null;

  @ApiProperty({ nullable: false, required: true, maxLength: 255 })
  viecdanglam: string;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  noilamviec: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  diachiNoilamviec: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 3 })
  idLhdn: string | null;

  @ApiProperty({ nullable: true, required: false })
  isThatnghiep: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  idLoaithatnghiep: number | null;

  @ApiProperty({ nullable: true, required: false })
  idTgThatnghiep: number | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 50 })
  nguoithuthap: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 50 })
  nguoicungcaptin: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 30 })
  dienthoai: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  email: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  ghichu: string | null;

  @ApiProperty({ nullable: true, required: false })
  displayOrder: number;

  @ApiProperty({ nullable: true, required: false, maxLength: 20 })
  mahoGd: string | null;

  @ApiProperty({ nullable: true, required: false })
  status: boolean;

  @ApiProperty({ nullable: true, required: false })
  idM02T11: string | null;

  @ApiProperty({ nullable: true, required: true, maxLength: 15 })
  madonvi: string;

  @ApiProperty({ nullable: true, required: false })
  ageMin: number | null;
}

export class TheodoiTainanLDDto {
  @ApiProperty({ nullable: true, required: false })
  idDoanhnghiep: string | null;

  @ApiProperty({ nullable: true, required: false })
  iduv: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 2 })
  idTainan: string | null;

  @ApiProperty({ nullable: true, required: false })
  ngay: string | Date | null;

  @ApiProperty({ nullable: true, required: false })
  mota: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  denghi: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  tenNoinhan: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 255 })
  emailNhan: string | null;

  @ApiProperty({ nullable: true, required: false, maxLength: 30 })
  zaloPhone: string | null;

  @ApiProperty({ nullable: true, required: false })
  status: boolean;

  @ApiProperty({ nullable: true, required: false })
  displayOrder: number;
}

export class addTheodoiVLDto {
  @ApiProperty({ nullable: true, required: false })
  // ngay: string | Date;
  ngay: string;

  @ApiProperty({ nullable: false, required: true, maxLength: 20 })
  maphieu: string;

  @ApiProperty({ nullable: false, required: true, maxLength: 20 })
  mahosoUv: string;

  @ApiProperty({ nullable: true, required: false })
  id01Apli: string | null;

  @ApiProperty({ nullable: true, required: false })
  idM02T11: string | null;

  @ApiProperty({ nullable: true, required: false })
  idVl: string | null;

  @ApiProperty({ nullable: false, required: true })
  idDoanhNghiep: string;

  @ApiProperty({ nullable: false, required: true })
  idChucdanh: number;

  @ApiProperty({ nullable: false, required: true })
  nganhId: number;

  @ApiProperty({ nullable: false, required: true })
  IdMucLuong: number;

  @ApiProperty({ nullable: true, required: false })
  tienluong: number;

  @ApiProperty({ nullable: false, required: true, maxLength: 4 })
  idLoaiDhld: string;

  @ApiProperty({ nullable: true, required: false })
  thoihanHopdong: number;

  @ApiProperty({ nullable: true, required: false, default: () => 'getdate()' })
  // ngaybatdau: string | Date;
  ngaybatdau: string;

  @ApiProperty({ nullable: true, required: false, default: () => 'getdate()' })
  // ngayketthuc: string | Date;
  ngayketthuc: string;

  @ApiProperty({ nullable: true, required: false, default: () => 'getdate()' })
  ngayktthucte: string;
  // ngayktthucte: string | Date;

  @ApiProperty({ nullable: true, required: false, default: () => '(0)' })
  hethanHd: boolean;

  @ApiProperty({ nullable: true, required: false, maxLength: 4000 })
  ghichu: string | null;

  @ApiProperty({ nullable: true, required: false })
  displayOrder: number;

  @ApiProperty({ nullable: true, required: false })
  status: boolean;

  @ApiProperty({ nullable: true, required: false })
  isThatnghiep: boolean | null;

  @ApiProperty({ nullable: true, required: false })
  soQdbhtn: number | null;

  @ApiProperty({ nullable: true, required: false })
  ngayQd: string | null;

  @ApiProperty({ nullable: false, required: true })
  idUv: string;
  // idUv: TblHoSoUngVien;
}
