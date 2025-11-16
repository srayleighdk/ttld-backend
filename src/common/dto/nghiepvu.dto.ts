import { ApiProperty } from '@nestjs/swagger';
import { SearchBaseDto } from './common.dto';
import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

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

export class getTuyendung extends SearchBaseDto {
  @ApiProperty({ required: false })
  @IsOptional()
  search: string;

  @ApiProperty({ required: false })
  @IsOptional()
  status: number;

  @ApiProperty({ required: false })
  @IsOptional()
  duyet: number;

  @ApiProperty({ required: false })
  @IsOptional()
  idDoanhNghiep: string;

  @ApiProperty({ required: false })
  @IsOptional()
  id: string;

  @ApiProperty({ required: false })
  @IsOptional()
  idUv: string;
}

export class getChapnoi extends SearchBaseDto {
  @ApiProperty({ required: false })
  @IsOptional()
  status: number;

  @ApiProperty({ required: false })
  @IsOptional()
  idTuyenDung: string;

  @ApiProperty({ required: false })
  @IsOptional()
  idDoanhNghiep: string;

  @ApiProperty({ required: false })
  @IsOptional()
  idUv: string;
}

export class getLichhen extends SearchBaseDto {
  @ApiProperty({ required: false })
  @IsOptional()
  status: number;

  @ApiProperty({ required: false })
  @IsOptional()
  date: string;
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

export class createTuyendungDto {
  @ApiProperty({ required: false, nullable: true, maxLength: 500 })
  @IsOptional()
  tdTieude: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  tdChucDanh: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  tdNganhkhac: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  tdSoluong: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 4000 })
  @IsOptional()
  tdMotacongviec: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4000 })
  @IsOptional()
  tdMotayeucau: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4000 })
  @IsOptional()
  tdQuyenloi: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4000 })
  @IsOptional()
  tdGhichu: string | null;

  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Numeric value with precision 18 and scale 0',
    type: Number,
    example: 123456789012345678,
  })
  @IsOptional()
  tdLuongkhoidiem: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  ngayNhanHoSo: string | Date;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  ngayHetNhanHoSo: string | Date | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  isDenKhiTuyenXong: boolean;

  @ApiProperty({ required: false, nullable: true, maxLength: 4000 })
  @IsOptional()
  tdNoinophoso: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4000 })
  @IsOptional()
  tdHosobaogom: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  tdYeuCauChieuCao: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  tdYeucauKinhnghiem: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  tdYeucauTuoiMin: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  tdYeucauTuoiMax: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  tdLanxem: number;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  tdDuyet: boolean;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  @IsOptional()
  tdId: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  @IsOptional()
  tdIdDoanhnghiep: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 3 })
  @IsOptional()
  nguonThuThap: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  soLuongDat: number;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  soLuongKhongDat: number;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  soLuongChoKetQua: number;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idMucLuong: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idDoTuoi: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4000 })
  @IsOptional()
  doanhNghiepYeuCau: string | null;

  // required
  @ApiProperty({ required: true, nullable: false })
  idDoituongCs: number;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idphieut11: string | null;

  // required
  @ApiProperty({ required: true, nullable: false })
  idDoanhNghiep: string;

  // required
  @ApiProperty({ required: true, nullable: false })
  tdYeuCauHocVan: number;

  // required
  @ApiProperty({ required: true, nullable: false })
  tdThoigianlamviec: number;

  // required
  @ApiProperty({ required: true, nullable: false })
  idKinhnghiem: string;

  // required
  @ApiProperty({ required: true, nullable: false })
  idBacHoc: string;

  // required
  @ApiProperty({ required: true, nullable: false })
  idKynang: string;

  // required
  @ApiProperty({ required: true, nullable: false })
  idHinhthucLv: string;

  // required
  @ApiProperty({ required: true, nullable: false })
  tdNoilamviec: number;

  // required
  @ApiProperty({ required: true, nullable: false })
  tdYeuCauTinHoc: string;

  // required
  @ApiProperty({ required: true, nullable: false })
  tdNganhnghe: number;

  // required
  @ApiProperty({ required: true, nullable: false })
  tdYeuCauNgoaiNgu: string;

  // required
  @ApiProperty({ required: true, nullable: false })
  tdYeuCauGioiTinh: number;
}

export class ChapnoiDto {
  @ApiProperty({ required: false, nullable: true, maxLength: 3 })
  idKieuChapNoi: string;

  @ApiProperty({ required: false, nullable: true })
  idUngVien: string | null;

  @ApiProperty({ required: false, nullable: true })
  idDoanhNghiep: string | null;

  @ApiProperty({ required: false, nullable: true })
  idTuyenDung: string | null;

  @ApiProperty({ required: false, nullable: true })
  ngayMuonHs: string;

  @ApiProperty({ required: false, nullable: true })
  ngayTraHs: string | null;

  @ApiProperty({ required: false, nullable: true })
  ghiChu: string | null;

  @ApiProperty({ required: false, nullable: true })
  idKetQua: number;

  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;
}

export class LichhenDto {
  @ApiProperty({ required: true, nullable: false })
  idUngVien: string;

  @ApiProperty({ required: true, nullable: false })
  idTuyenDung: string;

  @ApiProperty({ required: true, nullable: false })
  idDoanhNghiep: string;

  @ApiProperty({ required: true, nullable: false })
  idChapNoi: number;

  @ApiProperty({ required: false, nullable: true })
  ngayHen: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 8 })
  gioBatDau: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 255 })
  gioKetThuc: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 255 })
  ghiChu: string;

  @ApiProperty({ required: false, nullable: true })
  status: boolean;

  @ApiProperty({ required: false, nullable: true })
  idKetQua: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  lyDo: string | null;

  @ApiProperty({ required: false, nullable: true })
  sentEmail: boolean;

  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;
}

export class GiaiquyetVieclamDto extends SearchBaseDto {
  @ApiProperty({ required: false })
  @IsOptional()
  search: string;

  @ApiProperty({ required: false })
  @IsOptional()
  tungay: string;

  @ApiProperty({ required: false })
  @IsOptional()
  denngay: string;

  @ApiProperty({ required: false })
  @IsOptional()
  matinh: string;

  @ApiProperty({ required: false })
  @IsOptional()
  mahuyen: string;

  @ApiProperty({ required: false })
  @IsOptional()
  maxa: string;
}

export class createGiaiquyetVieclamDto {
  @ApiProperty({ required: true, nullable: false })
  iduv: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 20 })
  maphieu: string;

  @ApiProperty({ required: false, nullable: true })
  ngaylap: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 15 })
  idNguoiduyet: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  maCv: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  masoLd: string | null;

  @ApiProperty({ required: true, nullable: false })
  idLoaiDn: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  idTinh: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  idhuyen: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 8 })
  idxa: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  diachiLv: string | null;

  @ApiProperty({ required: true, nullable: false })
  idDn: string;

  @ApiProperty({ required: true, nullable: false })
  idKhuVuc: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  idNkt: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  idLoaiHd: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  tencongviec: string | null;

  @ApiProperty({ required: false, nullable: true })
  matVl: boolean;

  @ApiProperty({ required: false, nullable: true })
  ngaymatVl: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  diengiai: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  ghichu: string | null;

  @ApiProperty({ required: false, nullable: true })
  status: boolean;

  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;
  idVl: any;
}

export class getHosoXKLDDto extends SearchBaseDto {
  @ApiProperty({ required: false, nullable: true })
  tungay: string;

  @ApiProperty({ required: false, nullable: true })
  denngay: string;

  @ApiProperty({ required: false, nullable: true })
  quocgia: number;

  @ApiProperty({ required: false, nullable: true })
  dantoc: number;

  @ApiProperty({ required: false, nullable: true })
  LDdavenuoc: string;
}

export class getHosoDTNDto extends SearchBaseDto {
  @ApiProperty({ required: false, nullable: true })
  tungay: string;

  @ApiProperty({ required: false, nullable: true })
  denngay: string;

  @ApiProperty({ required: false, nullable: true })
  nguonDky: number;
}

export class createHosoXKLDDto {
  @ApiProperty({ required: true, nullable: false })
  dkxkldNgay: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 50 })
  dkxkldUsername: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 250 })
  imagePath: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  dkxkldEmail: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  dkxkldPassword: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 250 })
  dkxkldHoten: string | null;

  @ApiProperty({ required: false, nullable: true })
  dkxkldNgaysinh: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  dkxkldSohochieu: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 25 })
  dkxkldDienthoai: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 20 })
  dkxkldSoCmnd: string | null;

  @ApiProperty({ required: false, nullable: true })
  dkxkldNgaycap: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  dkxkldNoicap: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  dkxkldDantoc: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  dkxkldTongiao: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 10 })
  dkxkldChieucao: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 10 })
  dkxkldCannang: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  dkxkldNguyenquan: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 200 })
  dkxkldHokhauthuongtru: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  dkxkldDiachitamtru: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 400 })
  dkxkldChuyenmon: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  dkxkldBacdaotao: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  dkxkldDangdoan: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  dkxkldNganhnghemongmuon: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  dkxkldNndaduocdaotao: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4000 })
  dkxkldGhichu: string | null;

  @ApiProperty({ required: false, nullable: true })
  dkxkldSolanxem: number;

  @ApiProperty({ required: false, nullable: true })
  dkxkldhtTelephone: boolean;

  @ApiProperty({ required: false, nullable: true })
  dkxkldhtEmail: boolean;

  @ApiProperty({ required: false, nullable: true })
  dkxkldhtAddress: boolean;

  @ApiProperty({ required: false, nullable: true })
  daXuatCanh: boolean;

  @ApiProperty({ required: false, nullable: true })
  ngayXuatCanh: string;

  @ApiProperty({ required: false, nullable: true })
  daXem: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  idDoanhNghiep: string | null;

  @ApiProperty({ required: false, nullable: true })
  ngayGioiThieu: string | null;

  @ApiProperty({ required: false, nullable: true })
  nguoiBaoLanh: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 30 })
  dienthoailienhe: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  thonBuon: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 8 })
  xaPhuong: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  huyenThiThanhPho: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  tinh: string | null;

  @ApiProperty({ required: false, nullable: true })
  datSoTuyen: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @ApiProperty({ required: false, nullable: true })
  venuoc: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  ngayvenuoc: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  lydovenuoc: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  idNganhKinhTe: string | null;

  @ApiProperty({ required: false, nullable: true })
  vitrimongmuon: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  viecdanglam: string | null;
  // obj
  @ApiProperty({ required: true, nullable: false })
  dkxklddmTrinhdohocvan: number;
  // obj
  @ApiProperty({ required: true, nullable: false })
  dkxkldGioitinh: number;
  // obj
  @ApiProperty({ required: true, nullable: false })
  dkxkldKhanangtaichinh: boolean;
  // obj
  @ApiProperty({ required: true, nullable: false })
  dkxklddmNgoaingudaotao: number;
  // obj
  @ApiProperty({ required: true, nullable: false })
  dkxkldDuyet: boolean;
  // obj
  @ApiProperty({ required: true, nullable: false })
  dkxkldHochieu: boolean;
  // obj
  @ApiProperty({ required: true, nullable: false })
  dkxkldHonnhan: boolean;
  // obj
  @ApiProperty({ required: true, nullable: false })
  dkxkldIdTths: boolean;
  // obj
  @ApiProperty({ required: true, nullable: false })
  dkxkldIdKqpv: boolean;
  // obj
  @ApiProperty({ required: true, nullable: false })
  dkxklddmDoituongchinhsach: number;
  // obj
  @ApiProperty({ required: true, nullable: false })
  dkxklddmQuocgia: number;
}

export class createHosoDTNDto {
  @ApiProperty({ required: false, nullable: true })
  idloai: number | null;

  @ApiProperty({ required: false, nullable: true })
  dkdtnNgay: string | null;

  @ApiProperty({ required: true, nullable: false, maxLength: 50 })
  dkdtnUsername: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  dkdtnEmail: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  dkdtnPassword: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 250 })
  dkdtnHoten: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 250 })
  imagePath: string | null;

  @ApiProperty({ required: false, nullable: true })
  dkdtnNgaysinh: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  dkdtnChuyenmon: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 25 })
  dkdtnDienthoai: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  dkdtnDantoc: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  dkdtnTongiao: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 200 })
  dkdtnHokhauthuongtru: string | null;

  @ApiProperty({ required: false, nullable: true })
  dkdtndmNghenganhan: number | null;

  @ApiProperty({ required: false, nullable: true })
  dkdtndmNghesocap: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4000 })
  dkdtnGhichu: string | null;

  @ApiProperty({ required: false, nullable: true })
  dkdtnhtTelephone: boolean;

  @ApiProperty({ required: false, nullable: true })
  dkdtnhtEmail: boolean;

  @ApiProperty({ required: false, nullable: true })
  dkdtnhtAddress: boolean;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  soNhaDuong: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  maTinh: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  maHuyen: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 8 })
  maXa: string | null;

  @ApiProperty({ required: false, nullable: true })
  idDaoTao: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  nguyenQuan: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 5 })
  idTdNgoaiNgu: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 10 })
  chieuCao: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 10 })
  canNang: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 10 })
  matTrai: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 10 })
  matPhai: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  muMau: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  hoTenCha: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  hoTenMe: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 200 })
  diaChiBaoTin: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  dienThoaiBaoTin: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 200 })
  tinNhanBaoTin: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  soHoChieu: string | null;

  @ApiProperty({ required: false, nullable: true })
  docThan: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  daCoGiaDinh: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  daLyDi: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  soCon: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 200 })
  daLamViecONuocNgoai: string | null;

  @ApiProperty({ required: false, nullable: true })
  coBhtn: boolean | null;

  @ApiProperty({ required: false, nullable: true })
  idtv: string;

  @ApiProperty({ required: false, nullable: true })
  dkStatus: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  dkngonngu: string | null;

  @ApiProperty({ required: false, nullable: true })
  duyetdangky: boolean | null;
  // obj
  @ApiProperty({ required: true, nullable: false })
  dkdtndmDoituongchinhsach: number;
  // obj
  @ApiProperty({ required: true, nullable: false })
  dkdtndmTruong: number;
  // obj
  @ApiProperty({ required: true, nullable: false })
  dkdtnGioitinh: number;
  // obj
  @ApiProperty({ required: true, nullable: false })
  dkdtnDuyet: number;
  // obj
  @ApiProperty({ required: true, nullable: false })
  idTrangThaiTrungTuyen: boolean;
  // obj
  @ApiProperty({ required: false, nullable: true })
  dkdtndmTrinhdohocvanDtn: number;
  // obj
  @ApiProperty({ required: false, nullable: true })
  dkdtndmNghedaotao: number;
  // obj
  @ApiProperty({ required: false, nullable: true })
  dkdtndmNganhcaodang: number;
  // obj
  @ApiProperty({ required: false, nullable: true })
  dkdtndmNganhtrungcap: number;
}

export class getNhansuDto {
  @ApiProperty({ required: true, nullable: false })
  idDoanhNghiep: string;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  search: string;
}

export class GetThumoiDNthamgiaDto extends SearchBaseDto {
  @ApiProperty({ required: true, nullable: false })
  idPgd: number;

  @ApiProperty({ required: false, nullable: true })
  status: number;

  @ApiProperty({ required: false, nullable: true })
  userId: string;
}
export class MonthYearDto {
  @ApiProperty({ required: false, nullable: true })
  month: number;

  @ApiProperty({ required: false, nullable: true })
  year: number;
}

export class DNDkySGDDto extends SearchBaseDto {
  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idPgd: number;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  status: number;
}
export class createNhansuDto {
  @ApiProperty({ required: true, nullable: false })
  idDoanhNghiep: string;

  @ApiProperty({ required: true, nullable: false })
  iduv: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 50 })
  hoten: string;

  @ApiProperty({ required: true, nullable: false })
  idGioitinh: number;

  @ApiProperty({ required: true, nullable: false })
  idchucvu: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  diachi: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  dienthoai: string | null;

  @ApiProperty({ required: true, nullable: false })
  email: string;

  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}
export class editNhansuDto {
  @ApiProperty({ required: true, nullable: false })
  iduv: string;

  @ApiProperty({ required: true, nullable: false, maxLength: 50 })
  hoten: string;

  @ApiProperty({ required: true, nullable: false })
  idGioitinh: number;

  @ApiProperty({ required: true, nullable: false })
  idchucvu: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  diachi: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  dienthoai: string | null;

  @ApiProperty({ required: true, nullable: false })
  email: string;

  @ApiProperty({ required: false, nullable: true })
  displayOrder: number;

  @ApiProperty({ required: false, nullable: true })
  status: boolean;
}

export class addPhienGDDto {
  @ApiProperty({ required: true, nullable: false, maxLength: 300 })
  pgdTen: string;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  pgdNgay: string | Date;

  @ApiProperty({ required: false, nullable: true, maxLength: 8 })
  @IsOptional()
  pgdGio: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 1024 })
  @IsOptional()
  pgdDiadiem: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  duyet: boolean;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  @IsOptional()
  nguoiduyet: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 1024 })
  @IsOptional()
  ghichu: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  status: boolean;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  tongsoDndk: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  soDnPhongvan: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  soDnUyquyenPv: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  tongNhucauTd: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  nhucautrongtinh: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  nhucauNgoaitinh: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  nhucauNgoainuoc: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  nhucauTdldCotrinhdo: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  nhucauTdpt: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  soUvDangkyPgd: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  soUvThamgiaPgd: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  soUvDuoctuvan: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  soUvDuocPv: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  soUvDatsotuyen: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  trongdoUvNu: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  soLdCotrinhdoDatsotuyen: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  soLdptDatsotuyen: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  soLDhenphongvan: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  songuoiDkxkld: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  soketnoiThanhcong: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  @IsOptional()
  matinh: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  displayOrder: number;
}

export class addDnDkyPGDDto {
  @ApiProperty({ required: true, nullable: false })
  idDoanhnghiep: string;

  @ApiProperty({ required: true, nullable: false })
  idPhienGd: number;

  @ApiProperty({ required: true, nullable: false })
  soluong: number;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  ngaygui: string | Date;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  ngayPgd: Date;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  email: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  status: number;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  duyet: boolean;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  isThamgia: boolean;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  noidung: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  displayOrder: number;
}

export class TblDKySgdDto {
  @ApiProperty({ description: 'ID của đăng ký SGD', required: false })
  @IsString()
  @IsOptional()
  id?: string;

  @ApiProperty({ description: 'ID doanh nghiệp', required: false })
  @IsString()
  @IsOptional()
  idDoanhnghiep?: string;

  @ApiProperty({ description: 'Ngày đăng ký', required: false })
  @IsOptional()
  dksgdNgaydk?: string | Date | null;

  @ApiProperty({ description: 'Username', required: false, nullable: true })
  @IsString()
  @IsOptional()
  dksgdUsername?: string | null;

  @ApiProperty({ description: 'Email', required: false, nullable: true })
  @IsString()
  @IsOptional()
  dksgdEmail?: string | null;

  @ApiProperty({ description: 'Password', required: false, nullable: true })
  @IsString()
  @IsOptional()
  dksgdPassword?: string | null;

  @ApiProperty({ description: 'Tên', required: false, nullable: true })
  @IsString()
  @IsOptional()
  dksgdTen?: string | null;

  @ApiProperty({ description: 'Tên tắt', required: false, nullable: true })
  @IsString()
  @IsOptional()
  dksgdTentat?: string | null;

  @ApiProperty({ description: 'Mã hồ sơ', required: false, nullable: true })
  @IsString()
  @IsOptional()
  maHoSo?: string | null;

  @ApiProperty({
    description: 'Người liên hệ',
    required: false,
    nullable: true,
  })
  @IsString()
  @IsOptional()
  dksgdNguoilienhe?: string | null;

  @ApiProperty({ description: 'Website', required: false, nullable: true })
  @IsString()
  @IsOptional()
  dksgdWebsite?: string | null;

  @ApiProperty({ description: 'Số lao động', required: false, default: 0 })
  @IsNumber()
  @IsOptional()
  dksgdSolaodong?: number;

  @ApiProperty({
    description: 'Ngành nghề kinh doanh',
    required: false,
    nullable: true,
  })
  @IsString()
  @IsOptional()
  dksgdNganhnghekinhdoanh?: string | null;

  @ApiProperty({ description: 'Điện thoại', required: false, nullable: true })
  @IsString()
  @IsOptional()
  dksgdDienthoai?: string | null;

  @ApiProperty({ description: 'Fax', required: false, nullable: true })
  @IsString()
  @IsOptional()
  dksgdFax?: string | null;

  @ApiProperty({
    description: 'Địa chỉ chi tiết',
    required: false,
    nullable: true,
  })
  @IsString()
  @IsOptional()
  dksgdDiachichitiet?: string | null;

  @ApiProperty({
    description: 'Hình thức tham gia',
    required: false,
    nullable: true,
  })
  @IsString()
  @IsOptional()
  dksgddmHinhthucthamgia?: string | null;

  @ApiProperty({ description: 'Ngành nghề', required: false, nullable: true })
  @IsString()
  @IsOptional()
  dksgdNganhnghe?: string | null;

  @ApiProperty({ description: 'Ghi chú', required: false, nullable: true })
  @IsString()
  @IsOptional()
  dksgdGhichu?: string | null;

  @ApiProperty({ description: 'Số lần xem', required: false, default: 0 })
  @IsNumber()
  @IsOptional()
  dksgdSolanxem?: number;

  @ApiProperty({ description: 'Hiển thị', required: false, default: false })
  @IsBoolean()
  @IsOptional()
  dksgdHienthi?: boolean;

  @ApiProperty({
    description: 'Hiển thị người liên hệ',
    required: false,
    default: false,
  })
  @IsBoolean()
  @IsOptional()
  dksgdhtNlh?: boolean;

  @ApiProperty({
    description: 'Hiển thị điện thoại',
    required: false,
    default: false,
  })
  @IsBoolean()
  @IsOptional()
  dksgdhtTelephone?: boolean;

  @ApiProperty({
    description: 'Hiển thị website',
    required: false,
    default: false,
  })
  @IsBoolean()
  @IsOptional()
  dksgdhtWeb?: boolean;

  @ApiProperty({ description: 'Hiển thị fax', required: false, default: false })
  @IsBoolean()
  @IsOptional()
  dksgdhtFax?: boolean;

  @ApiProperty({
    description: 'Hiển thị email',
    required: false,
    default: false,
  })
  @IsBoolean()
  @IsOptional()
  dksgdhtEmail?: boolean;

  @ApiProperty({
    description: 'Hiển thị địa chỉ',
    required: false,
    default: false,
  })
  @IsBoolean()
  @IsOptional()
  dksgdhtAddress?: boolean;

  @ApiProperty({ description: 'Hiển thị tên', required: false, default: false })
  @IsBoolean()
  @IsOptional()
  dksgdhtName?: boolean;

  @ApiProperty({
    description: 'Mã doanh nghiệp',
    required: false,
    nullable: true,
  })
  @IsString()
  @IsOptional()
  maDn?: string | null;

  @ApiProperty({ description: 'Trạng thái', required: false, nullable: true })
  @IsOptional()
  dksgdDuyet?: boolean | null;

  @ApiProperty({
    description: 'Hình thức đăng ký',
    required: false,
    nullable: true,
  })
  @IsOptional()
  dksgddmHinhthucdoanhnghiep?: number | null;

  @ApiProperty({ description: 'Phiên gd lần', required: false, nullable: true })
  @IsOptional()
  dksgddmPhiengiaodichlan?: number | null;

  @ApiProperty({ description: 'DN phỏng vấn', required: false, nullable: true })
  tblDnPhongVans?: string[] | null;
}
// export class addDnDkySgdDto {
//   @ApiProperty({ required: true, nullable: false })
//   idDoanhnghiep: string;

//   @ApiProperty({ required: false, nullable: true })
//   @IsOptional()
//   dksgdNgaydk: string | Date;

//   @ApiProperty({ required: false, nullable: true, maxLength: 100 })
//   @IsOptional()
//   dksgdNguoilienhe: string | null;

//   @ApiProperty({ required: false, nullable: true, maxLength: 20 })
//   @IsOptional()
//   maHoSo: string | null;

//   @ApiProperty({ required: false, nullable: true })
//   @IsOptional()
//   dksgdHienthi: boolean;

//   @ApiProperty({ required: false, nullable: true, maxLength: 300 })
//   @IsOptional()
//   dksgdGhichu: string | null;

//   @ApiProperty({ required: false, nullable: true, maxLength: 50 })
//   @IsOptional()
//   dksgddmHinhthucthamgia: string | null;

//   @ApiProperty({ required: false, nullable: true })
//   @IsOptional()
//   isThamgia: boolean;

//   @ApiProperty({ required: false, nullable: true })
//   @IsOptional()
//   displayOrder: number;

//   @ApiProperty({ required: false, nullable: true })
//   @IsOptional()
//   filemail: string | null;
//   //relation
//   @ApiProperty({ required: true, nullable: false })
//   idPhienGd: number;

//   @ApiProperty({ required: true, nullable: false })
//   idDoanhNghiep: string;
// }

export class addDnDkySgduvDto {
  @ApiProperty({ required: true, nullable: false })
  idUngvien: string;

  @ApiProperty({ required: true, nullable: false })
  idPhienGd: number;

  @ApiProperty({ required: false, nullable: true, default: new Date() })
  @IsOptional()
  ngaydk: string | Date | null;

  @ApiProperty({ required: false, nullable: true, default: new Date() })
  @IsOptional()
  ngayPgd: string | Date | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  listIdDn: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 500 })
  @IsOptional()
  tieude: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 500 })
  @IsOptional()
  noidung: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  email: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  filemail: string | null;

  @ApiProperty({ required: false, nullable: true, default: false })
  @IsOptional()
  duyet: boolean;

  @ApiProperty({ required: false, nullable: true, default: 0 })
  @IsOptional()
  status: number;

  @ApiProperty({ required: false, nullable: true, default: false })
  @IsOptional()
  isThamgia: boolean;

  @ApiProperty({ required: false, nullable: true, default: 0 })
  @IsOptional()
  displayOrder: number;
}

export class getND70Dto extends SearchBaseDto {
  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  tungay: string ;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  denngay: string ;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  duyet: number;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  ttketqua: number;
}

export class createND70LDNNDto {
  @ApiProperty({ required: true, nullable: false })
  @IsNotEmpty()
  idDoanhNghiep: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  @IsOptional()
  soCv: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 500 })
  @IsOptional()
  tieude: string | null;

  @ApiProperty({ required: false, nullable: true, default: 0 })
  @IsOptional()
  noinhan: string | null;

  @ApiProperty({ required: false, nullable: true, default: 0 })
  @IsOptional()
  soluongNn: number;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  @IsOptional()
  nguoilienhe: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 30 })
  @IsOptional()
  dienthoai: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  email: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  ghichu: string | null;

  @ApiProperty({ required: false, nullable: true, default: 0 })
  @IsOptional()
  displayOrder: number;

  @ApiProperty({ required: false, nullable: true, default: 0 })
  @IsOptional()
  status: boolean;

  @ApiProperty({ required: false, nullable: true, default: 0 })
  @IsOptional()
  duyet: boolean;

  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  @IsOptional()
  sovanban: string | null;

  @ApiProperty({ required: false, nullable: true, default: new Date() })
  @IsOptional()
  ngayvanban: string | Date | null;

  @ApiProperty({ required: false, nullable: true, default: new Date() })
  @IsOptional()
  ngayhenkq: string | Date | null;

  @ApiProperty({ required: false, nullable: true, default: 0 })
  @IsOptional()
  isTraKetqua: boolean;

  @ApiProperty({ required: false, nullable: true, maxLength: 255 })
  @IsOptional()
  filePath: string | null;
}

export class createND70LDNNChitietDto {
  @ApiProperty({ required: true, nullable: false })
  @IsNotEmpty()
  idTuyenDung: string;

  @ApiProperty({ required: true, nullable: false })
  idLuotTuyendung: number;

  @ApiProperty({ required: true, nullable: false })
  idLoaichucdanh: number;

  @ApiProperty({ required: true, nullable: false })
  maChucDanh: number;

  @ApiProperty({ required: false, nullable: true, default: 0 })
  @IsOptional()
  soluong: number;

  @ApiProperty({ required: false, nullable: true, default: 0 })
  @IsOptional()
  soluongduyet: number;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  maThoigian: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 2 })
  @IsOptional()
  idHinhthuc: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 500 })
  @IsOptional()
  diadiem: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4000 })
  @IsOptional()
  motacongviec: string | null;

  @ApiProperty({ required: false, nullable: true, default: 'KXD' })
  @IsOptional()
  idBacHoc: string;

  @ApiProperty({ required: false, nullable: true, maxLength: 4 })
  @IsOptional()
  idKinhNghiem: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idDoTuoi: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  yeuCauGioiTinh: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idNganhnghe: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idMucLuong: number | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4000 })
  @IsOptional()
  yeucaukhac: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 4000 })
  @IsOptional()
  lydo: string | null;

  @ApiProperty({ required: false, nullable: true, default: 0 })
  @IsOptional()
  displayOrder: number;

  @ApiProperty({ required: false, nullable: true, default: 0 })
  @IsOptional()
  status: boolean;

  // @ApiProperty({ required: true, nullable: false })
  // @IsOptional()
  // idTuyenDung2: string;
}
