import { ApiProperty } from '@nestjs/swagger';
import { IsOptional } from 'class-validator';
import { SearchBaseDto } from '../common.dto';

export class getHsUVDto extends SearchBaseDto {
  @ApiProperty({ required: false })
  @IsOptional()
  search: string;

  @ApiProperty({ required: false })
  @IsOptional()
  filter: number;

  @ApiProperty({ required: false })
  @IsOptional()
  matinh: string;

  @ApiProperty({ required: false })
  @IsOptional()
  mahuyen: string;

  @ApiProperty({ required: false })
  @IsOptional()
  maxa: string;

  @ApiProperty({ required: false })
  @IsOptional()
  idDn: string;
}

export class createHosoUVDto {
  @ApiProperty({ required: true, nullable: false, maxLength: 50 })
  @IsOptional()
  uvUsername: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  @IsOptional()
  uvPassword: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 100 })
  @IsOptional()
  uvHoten: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  uvEmail: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  @IsOptional()
  maHoSo: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  cvMongMuon: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  documentPath: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  imagePath: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  uvDiachichitiet: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 30 })
  @IsOptional()
  uvDienthoai: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 16 })
  @IsOptional()
  uvSoCmnd: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  uvNgaycap: string | Date | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  @IsOptional()
  uvNoicap: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  uvGioitinh: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 10 })
  @IsOptional()
  uvChieucao: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 10 })
  @IsOptional()
  uvCannang: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 3 })
  @IsOptional()
  idNguonThuThap: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  uvNgaysinh: string | Date | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4000 })
  @IsOptional()
  uvcmCongviechientai: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  @IsOptional()
  uvnvNoilamviec: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  diachilienhe: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  @IsOptional()
  uvnvTienluong: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4000 })
  @IsOptional()
  uvGhichu: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4000 })
  @IsOptional()
  uvcmBangcap: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 200 })
  @IsOptional()
  uvcmKynang: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 400 })
  @IsOptional()
  uvcmTrinhdongoaingu: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 400 })
  @IsOptional()
  uvcmTrinhdotinhoc: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  uvcmKinhnghiem: number;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  uvDuyet: boolean;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  uvHienthi: boolean;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  uvhtTelephone: boolean;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  uvhtEmail: boolean;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  uvhtAddress: boolean;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  @IsOptional()
  uvId: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  newsletterSubscription: boolean;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  jobsletterSubscription: boolean;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  coBhtn: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  soNhaDuong: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idThanhPho: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  @IsOptional()
  idTinh: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  @IsOptional()
  idhuyen: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 8 })
  @IsOptional()
  idxa: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idTinhMoi: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idxaMoi: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idtv: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  @IsOptional()
  idBachoc: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idMucluong: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  @IsOptional()
  mahoGd: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  fileCv: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  displayOrder: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  ngayduyet: string | Date | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  uvTinhtrangtantatId: number | null;

  @ApiProperty({ required: false, nullable: true, default: 0 })
  @IsOptional()
  idDanToc: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  uvHonnhanId: boolean | null;

  @ApiProperty({ required: false, nullable: true, default: 1 })
  @IsOptional()
  uvnvVitrimongmuonid: number | null;

  @ApiProperty({ required: false, nullable: true, default: 5 })
  @IsOptional()
  uvnvThoigianId: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  uvDoituongchinhsachId: number | null;

  @ApiProperty({ required: false, nullable: true, default: 0 })
  @IsOptional()
  uvcmTrinhdoId: number | null;

  @ApiProperty({ required: false, nullable: true, default: 145 })
  @IsOptional()
  uvnvNganhngheId: number | null;

  @ApiProperty({ required: false, nullable: true, default: 0 })
  @IsOptional()
  uvnvHinhthuccongtyId: number | null;
  avatar: any;
  Cv: any;
  CV: any;
  uvDoituongchinhsach: any;
  uvTinhtrangtantat: any;
  uvnvHinhthuccongty: any;
  uvHonnhan: any;
  uvnvNganhnghe: any;
  uvcmTrinhdo: any;
  uvnvThoigian: any;
  uvnvVitrimongmuon: any;
  idBacHoc: any;
  tblVieclamUngViens: any;
  avatarUrl: any;
  id: any;
}
