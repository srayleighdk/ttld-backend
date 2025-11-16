import {
  Column,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { TblMau02Dt } from "./TblMau02Dt";
import { TblMau02Kn } from "./TblMau02Kn";

@Index("PK_Mau02TT11", ["idphieu"], { unique: true })
@Entity("tblMau02TT11", { schema: "dbo" })
export class TblMau02Tt11 {
  @PrimaryGeneratedColumn({ type: "bigint", name: "Idphieu" })
  idphieu: string;

  @Column("datetime", { name: "Ngaylap", default: () => "getdate()" })
  ngaylap: Date;

  @Column("varchar", { name: "Maphieu", length: 20 })
  maphieu: string;

  @Column("bigint", { name: "Iduv" })
  iduv: string;

  @Column("nvarchar", { name: "Hoten", length: 255 })
  hoten: string;

  @Column("varchar", { name: "SoCMND", nullable: true, length: 20 })
  soCmnd: string | null;

  @Column("varchar", { name: "MasoBHXH", nullable: true, length: 20 })
  masoBhxh: string | null;

  @Column("datetime", {
    name: "Ngaysinh",
    nullable: true,
    default: () => "getdate()",
  })
  ngaysinh: Date | null;

  @Column("int", { name: "IdGioitinh" })
  idGioitinh: number;

  @Column("int", { name: "IdDantoc", nullable: true })
  idDantoc: number | null;

  @Column("int", { name: "IdTongiao", nullable: true })
  idTongiao: number | null;

  @Column("varchar", { name: "MatinhHK", nullable: true, length: 2 })
  matinhHk: string | null;

  @Column("varchar", { name: "MahuyenHK", nullable: true, length: 5 })
  mahuyenHk: string | null;

  @Column("varchar", { name: "MaxaHK", nullable: true, length: 8 })
  maxaHk: string | null;

  @Column("nvarchar", { name: "DiachiHK", nullable: true, length: 255 })
  diachiHk: string | null;

  @Column("varchar", { name: "MatinhTT", nullable: true, length: 2 })
  matinhTt: string | null;

  @Column("varchar", { name: "MahuyenTT", nullable: true, length: 5 })
  mahuyenTt: string | null;

  @Column("varchar", { name: "MaxaTT", nullable: true, length: 8 })
  maxaTt: string | null;

  @Column("nvarchar", { name: "DiachiTT", nullable: true, length: 255 })
  diachiTt: string | null;

  @Column("int", { name: "Idhocvan" })
  idhocvan: number;

  @Column("varchar", { name: "IdBacHoc", nullable: true, length: 4 })
  idBacHoc: string | null;

  @Column("int", { name: "IdChuyenmon" })
  idChuyenmon: number;

  @Column("varchar", { name: "IdBacHocKhac", nullable: true, length: 4 })
  idBacHocKhac: string | null;

  @Column("int", { name: "IdChuyenmonKhac", nullable: true })
  idChuyenmonKhac: number | null;

  @Column("nvarchar", { name: "Trinhdok1", nullable: true, length: 255 })
  trinhdok1: string | null;

  @Column("nvarchar", { name: "Trinhdok2", nullable: true, length: 255 })
  trinhdok2: string | null;

  @Column("nvarchar", { name: "Kynangnghe", nullable: true, length: 255 })
  kynangnghe: string | null;

  @Column("int", { name: "Backynang", nullable: true })
  backynang: number | null;

  @Column("int", { name: "IdNNDT1", nullable: true })
  idNndt1: number | null;

  @Column("varchar", { name: "IdTDNN1", nullable: true, length: 5 })
  idTdnn1: string | null;

  @Column("int", { name: "MucNN1", nullable: true })
  mucNn1: number | null;

  @Column("int", { name: "IdNNDT2", nullable: true })
  idNndt2: number | null;

  @Column("varchar", { name: "IdTDNN2", nullable: true, length: 5 })
  idTdnn2: string | null;

  @Column("int", { name: "MucNN2", nullable: true })
  mucNn2: number | null;

  @Column("varchar", { name: "IdTDTH", nullable: true, length: 5 })
  idTdth: string | null;

  @Column("int", { name: "MucTH", nullable: true })
  mucTh: number | null;

  @Column("varchar", { name: "IdTDTHVP", nullable: true, length: 5 })
  idTdthvp: string | null;

  @Column("int", { name: "MucTHVP", nullable: true })
  mucThvp: number | null;

  @Column("varchar", { name: "IdKynang", nullable: true, length: 4 })
  idKynang: string | null;

  @Column("bit", { name: "chkGT", nullable: true })
  chkGt: boolean | null;

  @Column("bit", { name: "chkNS", nullable: true })
  chkNs: boolean | null;

  @Column("bit", { name: "chkNHOM", nullable: true })
  chkNhom: boolean | null;

  @Column("bit", { name: "chkGS", nullable: true })
  chkGs: boolean | null;

  @Column("bit", { name: "chkKHAC", nullable: true })
  chkKhac: boolean | null;

  @Column("bit", { name: "chkTTR", nullable: true })
  chkTtr: boolean | null;

  @Column("bit", { name: "chkTH", nullable: true })
  chkTh: boolean | null;

  @Column("bit", { name: "chkDL", nullable: true })
  chkDl: boolean | null;

  @Column("bit", { name: "chkPB", nullable: true })
  chkPb: boolean | null;

  @Column("bit", { name: "chkQLTG", nullable: true })
  chkQltg: boolean | null;

  @Column("bit", { name: "chkTU", nullable: true })
  chkTu: boolean | null;

  @Column("bit", { name: "chkAPL", nullable: true })
  chkApl: boolean | null;

  @Column("nvarchar", { name: "Kynangkhac", nullable: true, length: 255 })
  kynangkhac: string | null;

  @Column("nvarchar", { name: "KinhnghiemLV", nullable: true })
  kinhnghiemLv: string | null;

  @Column("bit", { name: "LVNuocngoai", nullable: true, default: () => "(1)" })
  lvNuocngoai: boolean | null;

  @Column("nvarchar", { name: "LVNuocngoaitai", nullable: true, length: 255 })
  lvNuocngoaitai: string | null;

  @Column("varchar", { name: "IdLHDN", nullable: true, length: 3 })
  idLhdn: string | null;

  @Column("nvarchar", { name: "TenVV", length: 255 })
  tenVv: string;

  @Column("nvarchar", { name: "MotaCV" })
  motaCv: string;

  @Column("int", { name: "NganhId", nullable: true })
  nganhId: number | null;

  @Column("int", { name: "level1", nullable: true })
  level1: number | null;

  @Column("int", { name: "level2", nullable: true })
  level2: number | null;

  @Column("int", { name: "level3", nullable: true })
  level3: number | null;

  @Column("int", { name: "level4", nullable: true })
  level4: number | null;

  @Column("int", { name: "IdChucvu", nullable: true })
  idChucvu: number | null;

  @Column("varchar", { name: "IdKinhnghiem", nullable: true, length: 4 })
  idKinhnghiem: string | null;

  @Column("varchar", { name: "NoiLVTinh1", nullable: true, length: 2 })
  noiLvTinh1: string | null;

  @Column("int", { name: "NoiLVKCN1", nullable: true })
  noiLvkcn1: number | null;

  @Column("varchar", { name: "NoiLVTinh2", nullable: true, length: 2 })
  noiLvTinh2: string | null;

  @Column("int", { name: "NoiLVKCN2", nullable: true })
  noiLvkcn2: number | null;

  @Column("varchar", { name: "IdLoaiDHLD", nullable: true, length: 4 })
  idLoaiDhld: string | null;

  @Column("int", { name: "IdCalamviec", nullable: true })
  idCalamviec: number | null;

  @Column("varchar", { name: "IdHinhthuc", nullable: true, length: 2 })
  idHinhthuc: string | null;

  @Column("varchar", { name: "IdMucdich", nullable: true, length: 2 })
  idMucdich: string | null;

  @Column("int", { name: "IdMucluong", nullable: true })
  idMucluong: number | null;

  @Column("bit", { name: "chkPL01", nullable: true })
  chkPl01: boolean | null;

  @Column("bit", { name: "chkPL02", nullable: true })
  chkPl02: boolean | null;

  @Column("bit", { name: "chkPL03", nullable: true })
  chkPl03: boolean | null;

  @Column("bit", { name: "chkPL04", nullable: true })
  chkPl04: boolean | null;

  @Column("numeric", {
    name: "TienPhucloi",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  tienPhucloi: number | null;

  @Column("bit", { name: "chkPL05", nullable: true })
  chkPl05: boolean | null;

  @Column("bit", { name: "chkPL06", nullable: true })
  chkPl06: boolean | null;

  @Column("bit", { name: "chkPL07", nullable: true })
  chkPl07: boolean | null;

  @Column("bit", { name: "chkPL08", nullable: true })
  chkPl08: boolean | null;

  @Column("bit", { name: "chkPL09", nullable: true })
  chkPl09: boolean | null;

  @Column("bit", { name: "chkPL10", nullable: true })
  chkPl10: boolean | null;

  @Column("bit", { name: "chkPL11", nullable: true })
  chkPl11: boolean | null;

  @Column("bit", { name: "chkPL12", nullable: true })
  chkPl12: boolean | null;

  @Column("bit", { name: "chkPL13", nullable: true })
  chkPl13: boolean | null;

  @Column("bit", { name: "chkPL14", nullable: true })
  chkPl14: boolean | null;

  @Column("bit", { name: "chkPL15", nullable: true })
  chkPl15: boolean | null;

  @Column("bit", { name: "chkPL16", nullable: true })
  chkPl16: boolean | null;

  @Column("bit", { name: "chkPL17", nullable: true })
  chkPl17: boolean | null;

  @Column("nvarchar", { name: "Phucloikhac", nullable: true, length: 50 })
  phucloikhac: string | null;

  @Column("bit", { name: "chkNL1", nullable: true })
  chkNl1: boolean | null;

  @Column("bit", { name: "chkNL2", nullable: true })
  chkNl2: boolean | null;

  @Column("bit", { name: "chkNL3", nullable: true })
  chkNl3: boolean | null;

  @Column("bit", { name: "chkTL1", nullable: true })
  chkTl1: boolean | null;

  @Column("bit", { name: "chkTL2", nullable: true })
  chkTl2: boolean | null;

  @Column("bit", { name: "chkTL3", nullable: true })
  chkTl3: boolean | null;

  @Column("bit", { name: "chkDL1", nullable: true })
  chkDl1: boolean | null;

  @Column("bit", { name: "chkDL2", nullable: true })
  chkDl2: boolean | null;

  @Column("bit", { name: "chkDL3", nullable: true })
  chkDl3: boolean | null;

  @Column("bit", { name: "chkNN1", nullable: true })
  chkNn1: boolean | null;

  @Column("bit", { name: "chkNN2", nullable: true })
  chkNn2: boolean | null;

  @Column("bit", { name: "chkNN3", nullable: true })
  chkNn3: boolean | null;

  @Column("bit", { name: "chkY01", nullable: true })
  chkY01: boolean | null;

  @Column("bit", { name: "chkY02", nullable: true })
  chkY02: boolean | null;

  @Column("bit", { name: "chkTY1", nullable: true })
  chkTy1: boolean | null;

  @Column("bit", { name: "chkTY2", nullable: true })
  chkTy2: boolean | null;

  @Column("bit", { name: "chkTY3", nullable: true })
  chkTy3: boolean | null;

  @Column("bit", { name: "chk2T1", nullable: true })
  chk2T1: boolean | null;

  @Column("bit", { name: "chk2T2", nullable: true })
  chk2T2: boolean | null;

  @Column("bit", { name: "chk2T3", nullable: true })
  chk2T3: boolean | null;

  @Column("bit", { name: "chk2T4", nullable: true })
  chk2T4: boolean | null;

  @Column("bit", { name: "chk2T5", nullable: true })
  chk2T5: boolean | null;

  @Column("bit", { name: "SSLV1", nullable: true })
  sslv1: boolean | null;

  @Column("int", { name: "SSLV2", nullable: true })
  sslv2: number | null;

  @Column("varchar", { name: "IdHinhthucTD", nullable: true, length: 2 })
  idHinhthucTd: string | null;

  @Column("nvarchar", { name: "TenLienhe", nullable: true, length: 50 })
  tenLienhe: string | null;

  @Column("nvarchar", { name: "Dienthoai", nullable: true, length: 50 })
  dienthoai: string | null;

  @Column("nvarchar", { name: "Email", nullable: true, length: 255 })
  email: string | null;

  @Column("bit", { name: "NhanSMS", default: () => "(1)" })
  nhanSms: boolean;

  @Column("bit", { name: "NhanEMail", default: () => "(1)" })
  nhanEMail: boolean;

  @Column("nvarchar", { name: "Hinhthuckhac", nullable: true, length: 255 })
  hinhthuckhac: string | null;

  @Column("nvarchar", { name: "TenNguoiViet", nullable: true, length: 50 })
  tenNguoiViet: string | null;

  @Column("int", { name: "DisplayOrder", default: () => "(0)" })
  displayOrder: number;

  @Column("datetime", { name: "CreatedDate", default: () => "getdate()" })
  createdDate: Date;

  @Column("varchar", { name: "CreatedBy", length: 50 })
  createdBy: string;

  @Column("datetime", { name: "ModifiredDate", default: () => "getdate()" })
  modifiredDate: Date;

  @Column("nvarchar", { name: "ModifiredBy", length: 50 })
  modifiredBy: string;

  @Column("varchar", { name: "MahoGD", nullable: true, length: 20 })
  mahoGd: string | null;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;

  @Column("int", { name: "IdStatusVieclam" })
  idStatusVieclam: number;

  @Column("datetime", {
    name: "Ngaycap",
    nullable: true,
    default: () => "getdate()",
  })
  ngaycap: Date | null;

  @Column("nvarchar", { name: "Noicap", nullable: true, length: 255 })
  noicap: string | null;

  @Column("int", { name: "IdDoituongCS", nullable: true })
  idDoituongCs: number | null;

  @Column("int", { name: "IdTantat", nullable: true })
  idTantat: number | null;

  @Column("bit", { name: "IdTTHonNhan", nullable: true })
  idTtHonNhan: boolean | null;

  @Column("nvarchar", { name: "Congviechientai", nullable: true, length: 4000 })
  congviechientai: string | null;

  @Column("nvarchar", { name: "UrlFile", nullable: true, length: 255 })
  urlFile: string | null;

  @Column("nvarchar", { name: "ThonHK", nullable: true, length: 255 })
  thonHk: string | null;

  @Column("nvarchar", { name: "ThonTT", nullable: true, length: 255 })
  thonTt: string | null;

  @Column("nvarchar", { name: "Dieukienlamviec", nullable: true, length: 1000 })
  dieukienlamviec: string | null;

  @Column("nvarchar", { name: "KhanangNoitroi", nullable: true, length: 255 })
  khanangNoitroi: string | null;

  @Column("numeric", {
    name: "MucLuongTruocThatNghiep",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  mucLuongTruocThatNghiep: number | null;

  @Column("nvarchar", { name: "LienHeTimViec", nullable: true, length: 255 })
  lienHeTimViec: string | null;

  @Column("nvarchar", { name: "suckhoe", nullable: true, length: 50 })
  suckhoe: string | null;

  @Column("int", { name: "Cao", nullable: true })
  cao: number | null;

  @Column("numeric", { name: "nang", nullable: true, precision: 6, scale: 2 })
  nang: number | null;

  @Column("int", { name: "idNguyennhanTN", nullable: true })
  idNguyennhanTn: number | null;

  @Column("bit", { name: "chkTuvanCS", nullable: true })
  chkTuvanCs: boolean | null;

  @Column("bit", { name: "chkTuvanVL", nullable: true })
  chkTuvanVl: boolean | null;

  @Column("bit", { name: "chkTuvanDT", nullable: true })
  chkTuvanDt: boolean | null;

  @Column("bit", { name: "chkTuvanBhtn", nullable: true })
  chkTuvanBhtn: boolean | null;

  @Column("bit", { name: "chkTuvankhac", nullable: true })
  chkTuvankhac: boolean | null;

  @Column("nvarchar", { name: "DKyKhac", nullable: true, length: 255 })
  dKyKhac: string | null;

  @Column("varchar", { name: "IdNguonThuThap", nullable: true, length: 3 })
  idNguonThuThap: string | null;

  @Column("uniqueidentifier", { name: "IdVetinh", nullable: true })
  idVetinh: string | null;

  @Column("int", { name: "IdTinhHK", default: () => "(0)" })
  idTinhHk: number;

  @Column("int", { name: "IdXaHK", default: () => "(0)" })
  idXaHk: number;

  @Column("int", { name: "IdTinhTT", default: () => "(0)" })
  idTinhTt: number;

  @Column("int", { name: "IdXaTT", default: () => "(0)" })
  idXaTt: number;

  @Column("int", { name: "IdDoituongBH", nullable: true })
  idDoituongBh: number | null;

  @Column("int", { name: "Soluot", default: () => "(0)" })
  soluot: number;

  @Column("bit", { name: "IsClose", default: () => "(0)" })
  isClose: boolean;

  @OneToMany(() => TblMau02Dt, (tblMau02Dt) => tblMau02Dt.idphieu2)
  tblMau02Dts: TblMau02Dt[];

  @OneToMany(() => TblMau02Kn, (tblMau02Kn) => tblMau02Kn.idphieu2)
  tblMau02Kns: TblMau02Kn[];
}
