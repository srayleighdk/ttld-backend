import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { SearchBaseDto } from './common.dto';
import { Transform } from 'class-transformer';
export class SearchDanhmucDto extends SearchBaseDto {
  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  search: string;
}
export class KCNDto extends SearchBaseDto {
  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  search: string;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  matinh: string;
}

export class GetDmXaMoiDto extends SearchBaseDto {
  @ApiProperty({ required: false })
  @IsOptional()
  search: string;

  @ApiProperty({ required: false })
  @IsOptional()
  matinh: string;

  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: false })
  status: boolean;
}
export class GetDmXaDto extends SearchBaseDto {
  @ApiProperty({ required: false })
  @IsOptional()
  search: string;

  @ApiProperty({ required: false })
  @IsOptional()
  mahuyen: string;

  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: false })
  status: boolean;
}
export class KhuCongnghiepDto {
  @ApiProperty({ required: false, nullable: true, maxLength: 100 })
  @IsOptional()
  kcnTen: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  displayOrder: number;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  status: boolean;

  @ApiProperty({ required: true, nullable: false })
  @IsOptional()
  matinh: string;
}
export class TinhtrangVieclamDto {
  @ApiProperty({ required: true, nullable: false, maxLength: 50 })
  @IsOptional()
  tenTrangThai: string;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  displayOrder: number;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  status: boolean;
}
export class PhanloaiVieclamDto {
  @ApiProperty({ required: true, nullable: false, maxLength: 100 })
  @IsOptional()
  loaivieclamTen: string;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  displayOrder: number;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  status: boolean;
}
export class GetDmThonDto {
  @ApiProperty({ required: false })
  @IsOptional()
  search: string;

  @ApiProperty({ required: false })
  @IsOptional()
  maxa: string;

  // @IsOptional()
  // @IsNotEmpty()
  // @ApiProperty({ required: false })
  // status: boolean;
}
export class CreateDmChucDanhDto {
  @IsOptional()
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ required: true, maxLength: 100 })
  tenChucDanh: string;

  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: false })
  displayOrder: number;

  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: false })
  status: boolean;
}

export class EditDmChucDanhDto {
  @IsOptional()
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ required: true, maxLength: 100 })
  tenChucDanh: string;

  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: false })
  displayOrder: number;

  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: false })
  status: boolean;
}

export class CreateDmChuyenMonDto {
  @IsOptional()
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ required: true, maxLength: 100 })
  tenChuyenMon: string;

  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: false })
  displayOrder: number;

  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: false })
  status: boolean;
}

export class EditDmChuyenMonDto {
  @IsOptional()
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ required: true, maxLength: 100 })
  tenChuyenMon: string;

  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: false })
  displayOrder: number;

  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: false })
  status: boolean;
}

export class CreateDmDoiTuongDto {
  @IsOptional()
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ required: true, maxLength: 50 })
  dtcsTen: string;

  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: false })
  displayOrder: number;

  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: false })
  status: boolean;
}

export class EditDmDoiTuongDto {
  @IsOptional()
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ required: true, maxLength: 50 })
  dtcsTen: string;

  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: false })
  displayOrder: number;

  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: false })
  status: boolean;
}

export class CreateDmTTTanTatDto {
  @IsOptional()
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ required: true, maxLength: 50 })
  tantatTen: string;

  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: false })
  displayOrder: number;

  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: false })
  status: boolean;
}

export class EditDmTTTanTatDto {
  @IsOptional()
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ required: true, maxLength: 50 })
  tantatTen: string;

  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: false })
  displayOrder: number;

  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: false })
  status: boolean;
}

export class CreateDmTgLamViecDto {
  @IsOptional()
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ required: true, maxLength: 50 })
  tenThoigian: string;

  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: false })
  displayOrder: number;

  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: false })
  status: boolean;
  idhinhthuclamviec: any;
}

export class EditDmTgLamViecDto {
  @IsOptional()
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ required: true, maxLength: 50 })
  tenThoigian: string;

  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: false })
  displayOrder: number;

  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ required: false })
  status: boolean;
}

export class CreateDmNNTuyendungDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  manhom: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 200 })
  nganhTen: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}

export class EditDmNNTuyendungDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true })
  manhom: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 200 })
  nganhTen: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}

export class CreateDmNNKinhteDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: false, maxLength: 4 })
  idNkt: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  tenNganhKt: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  manhom: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}

export class EditDmNNKinhteDto {
  // @IsOptional()
  // @IsString()
  // @ApiProperty({ required: false, nullable: false, maxLength: 4 })
  // idNkt: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  tenNganhKt: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  manhom: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}

export class CreateDmNDaotaoNgheDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 300 })
  nnTen: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  bachoc: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 200 })
  summary: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class EditDmNDaotaoNgheDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 300 })
  nnTen: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  bachoc: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 200 })
  summary: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class CreateDmBacHocDaotaoDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 4 })
  idBacHoc: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 128 })
  description: string;

  // @IsOptional()
  // @IsString()
  // @ApiProperty({ required: true, nullable: false, maxLength: 4 })
  // idNhom: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  ordinalNumbers: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
  idNhom: string;
}
export class EditDmBacHocDaotaoDto {
  // @IsOptional()
  // @IsString()
  // @ApiProperty({ required: true, nullable: false, maxLength: 4 })
  // idBacHoc: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 128 })
  description: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  ordinalNumbers: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}

export class DmCapdoNghenghiepDto {
  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: true, nullable: false })
  groupId: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: true, nullable: false })
  level1: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: true, nullable: false })
  level2: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: true, nullable: false })
  level3: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: true, nullable: false })
  level4: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: true, nullable: false })
  level5: number;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, maxLength: 255 })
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

export class CreateDmchuyennganhDto {
  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: true, nullable: false })
  sott: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: true, nullable: false })
  ma: number;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  ten: string;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  show: boolean;
}
export class EditDmchuyennganhDto {
  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: true, nullable: false })
  sott: number;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  ten: string;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  show: boolean;
}

export class CreateDmNguonViecLamDto {
  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: true, nullable: true })
  maNguonVlt: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 50 })
  tenNguonVlt: string;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class EditDmNguonViecLamDto {
  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 50 })
  tenNguonVlt: string;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class CreateDmNguonThuThapDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 3 })
  idNguonThuThap: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 100 })
  tenNguonThuThap: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class EditDmNguonThuThapDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 100 })
  tenNguonThuThap: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class DmDanTocDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 50 })
  tenDt: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class DmTongiaoDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 50 })
  tenTg: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}

export class CreateDmQuocGiaDto {
  // @IsOptional()
  // @IsNumber()
  // @ApiProperty({ required: true, nullable: false })
  // maQuocGia: number;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 255 })
  tenQuocGia: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  viettat: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}

export class EditDmQuocGiaDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 255 })
  tenQuocGia: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  viettat: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}

export class CreateDmTinhDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 2 })
  matinh: string;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 50 })
  tentinh: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  mabhyt: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  DisplayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  show: boolean;
}

export class EditDmTinhDto {
  // @IsOptional()
  // @IsString()
  // @ApiProperty({ required: true, nullable: false, maxLength: 2 })
  // matinh: string
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 50 })
  tentinh: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  mabhyt: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  DisplayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  show: boolean;
}
export class EditDmHuyenDto {
  // @IsOptional()
  // @IsString()
  // @ApiProperty({ required: true, nullable: false, maxLength: 5 })
  // matinh: mahuyen
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 50 })
  tenhuyen: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  mabhyt: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  sott: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  show: boolean;
}
export class GetHuyenDto extends SearchBaseDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true })
  matinh: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true })
  search: string;
}
export class CreateDmHuyenDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 5 })
  mahuyen: string;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 50 })
  tenhuyen: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  mabhyt: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  sott: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  show: boolean;
}

export class CreateDmXanDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 8 })
  maxa: string;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tenxa: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  matinh: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  sott: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  kind: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  show: boolean;
}

export class EditDmXanDto {
  // @IsOptional()
  // @IsString()
  // @ApiProperty({ required: true, nullable: false, maxLength: 5 })
  // maxa: string;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tenxa: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  matinh: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  sott: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  kind: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  show: boolean;
}
export class CreateDmThonDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 12 })
  ma: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false })
  maxa: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  ten: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  tenchitiet: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  sott: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  show: boolean;
}
export class EditDmThonDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  ten: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  tenchitiet: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  sott: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  show: boolean;
}
export class DmTDVanhoaDto {
  // @IsOptional()
  // @IsString()
  // @ApiProperty({ required: true, nullable: false, maxLength: 5 })
  // maxa: string;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  hocvanTen: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class DmTDHocvanDto {
  // @IsOptional()
  // @IsString()
  // @ApiProperty({ required: true, nullable: false, maxLength: 5 })
  // maxa: string;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  hocvanTen: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  idCaphoc: number;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  phanloai: string;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class CreateDmTrinhDoTinHocDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 5 })
  tdthId: string;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tdthTen: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class EditDmTrinhDoTinHocDto {
  // @IsOptional()
  // @IsString()
  // @ApiProperty({ required: true, nullable: false, maxLength: 5 })
  // tdthId: string;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tdthTen: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class CreateDmTrinhDoNgoaiNguDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 5 })
  tdnnId: string;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tdnnTen: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class EditDmTrinhDoNgoaiNguDto {
  // @IsOptional()
  // @IsString()
  // @ApiProperty({ required: true, nullable: false, maxLength: 5 })
  // tdthId: string;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tdnnTen: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}

export class DmHinhThucDaoTaoDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 150 })
  htdtTen: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class DmHinhThucDoanhNghiepDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 150 })
  tenHinhthuc: string;

  @IsOptional()
  @ApiProperty({ required: true, nullable: false, maxLength: 3 })
  idLhdn: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class CreateDmLoaiHinhDoanhNghiepDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 3 })
  idLhdn: string;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tenLoaiHinh: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class EditDmLoaiHinhDoanhNghiepDto {
  // @IsOptional()
  // @IsString()
  // @ApiProperty({ required: true, nullable: false, maxLength: 5 })
  // tdthId: string;
  //
  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tenLoaiHinh: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class DmNganhHocDto {
  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: true, nullable: false })
  id: number;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 50 })
  nganhhocTen: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class CreateAppDonviDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 15 })
  madonvi: string;
  //
  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: true })
  idCapQl: number;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 15 })
  macaptren: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  tencaptren: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  tendonvi: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  tenReport: string;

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
  @ApiProperty({ required: false, nullable: true, maxLength: 30 })
  masothue: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 30 })
  sotk: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  nganhang: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  chucdanhLd: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tenLd: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  chucdanhKt: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tenKt: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  chucdanhQt: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tenQt: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  emailDefault: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  passwordDefault: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 150 })
  smtpServer: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  smtpPort: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  enableSsl: boolean;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  smtpUseDefaultCredentials: boolean;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  emailUser: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  emailPassword: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  maTinh: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  maHuyen: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 8 })
  maXa: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  thonbuon: string;

  @IsOptional()
  @ApiProperty({ type: 'string', format: 'binary', required: false })
  @Transform(({ value }) => (value ? Buffer.from(value) : null))
  logos: Buffer | null;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  sott: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class EditAppDonviDto {
  // @IsOptional()
  // @IsString()
  // @ApiProperty({ required: true, nullable: false, maxLength: 15 })
  // madonvi: string;
  //
  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: true })
  idCapQl: number;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false, maxLength: 15 })
  macaptren: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  tencaptren: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  tendonvi: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  tenReport: string;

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
  @ApiProperty({ required: false, nullable: true, maxLength: 30 })
  masothue: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 30 })
  sotk: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  nganhang: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  chucdanhLd: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tenLd: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  chucdanhKt: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tenKt: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  chucdanhQt: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  tenQt: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  emailDefault: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  passwordDefault: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 150 })
  smtpServer: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  smtpPort: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  enableSsl: boolean;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  smtpUseDefaultCredentials: boolean;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  emailUser: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  emailPassword: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  maTinh: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  maHuyen: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 8 })
  maXa: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  thonbuon: string;

  @IsOptional()
  @ApiProperty({ type: 'string', format: 'binary', required: false })
  @Transform(({ value }) => (value ? Buffer.from(value) : null))
  logos: Buffer | null;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  sott: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}

export class GetLevelJobAllDto extends SearchBaseDto {
  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  search: string;
}

export class GetLevelJobDto extends SearchBaseDto {
  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  @IsNumber()
  id: number;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  @IsNumber()
  level: number;

  // @ApiProperty({ required: false, nullable: true, maxLength: 1 })
  // @IsOptional()
  // @IsNumber()
  // level1: number;

  // @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  // @IsOptional()
  // @IsNumber()
  // level2: number;

  // @ApiProperty({ required: false, nullable: true, maxLength: 3 })
  // @IsOptional()
  // @IsNumber()
  // level3: number;

  // @ApiProperty({ required: false, nullable: true })
  // @IsOptional()
  // @IsNumber()
  // level4: number;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  search: string;
}
