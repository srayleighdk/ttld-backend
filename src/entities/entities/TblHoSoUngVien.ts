import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { GtvlHoSo } from "./GtvlHoSo";
import { TblDmChucDanh } from "./TblDmChucDanh";
import { TblDmDoiTuongChinhSach } from "./TblDmDoiTuongChinhSach";
import { TblDmHinhThucDoanhNghiep } from "./TblDmHinhThucDoanhNghiep";
import { TblDmNganh } from "./TblDmNganh";
import { TblDmThoiGianLamViec } from "./TblDmThoiGianLamViec";
import { TblDmTinhTrangTanTat } from "./TblDmTinhTrangTanTat";
import { TblDmTrinhDoHocVan } from "./TblDmTrinhDoHocVan";
import { TblDmDanToc } from "./TblDmDanToc";
import { TblDmTtHonNhan } from "./TblDmTtHonNhan";
import { TblM04Plin23 } from "./TblM04Plin23";
import { TblMsgUngvien } from "./TblMsgUngvien";
import { TblPhongVanUngvien } from "./TblPhongVanUngvien";
import { TblUvDangkyVieclam } from "./TblUvDangkyVieclam";
import { TblVieclamUngVien } from "./TblVieclamUngVien";

@Index("PK_tb_hosoungvien", ["id"], { unique: true })
@Entity("tblHoSoUngVien", { schema: "dbo" })
export class TblHoSoUngVien {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id" })
  id: string;

  @Column("varchar", { name: "uv_username", length: 50 })
  uvUsername: string;

  @Column("varchar", { name: "uv_password", nullable: true, length: 255 })
  uvPassword: string | null;

  @Column("nvarchar", { name: "uv_hoten", nullable: true, length: 100 })
  uvHoten: string | null;

  @Column("nvarchar", { name: "uv_email", nullable: true, length: 255 })
  uvEmail: string | null;

  @Column("varchar", { name: "MaHoSo", nullable: true, length: 20 })
  maHoSo: string | null;

  @Column("nvarchar", { name: "CVMongMuon", nullable: true, length: 255 })
  cvMongMuon: string | null;

  @Column("nvarchar", { name: "DocumentPath", nullable: true, length: 255 })
  documentPath: string | null;

  @Column("nvarchar", { name: "ImagePath", nullable: true, length: 255 })
  imagePath: string | null;

  @Column("nvarchar", { name: "uv_diachichitiet", nullable: true, length: 255 })
  uvDiachichitiet: string | null;

  @Column("varchar", { name: "uv_dienthoai", nullable: true, length: 30 })
  uvDienthoai: string | null;

  @Column("varchar", { name: "uv_soCMND", nullable: true, length: 16 })
  uvSoCmnd: string | null;

  @Column("datetime", { name: "uv_Ngaycap", nullable: true })
  uvNgaycap: Date | null;

  @Column("nvarchar", { name: "uv_Noicap", nullable: true, length: 50 })
  uvNoicap: string | null;

  @Column("int", { name: "uv_gioitinh", nullable: true })
  uvGioitinh: number | null;

  @Column("varchar", { name: "uv_chieucao", nullable: true, length: 10 })
  uvChieucao: string | null;

  @Column("varchar", { name: "uv_cannang", nullable: true, length: 10 })
  uvCannang: string | null;

  @Column("datetime", { name: "uv_ngaysinh", nullable: true })
  uvNgaysinh: Date | null;

  @Column("nvarchar", {
    name: "uvcm_congviechientai",
    nullable: true,
    length: 4000,
  })
  uvcmCongviechientai: string | null;

  @Column("varchar", { name: "uvnv_noilamviec", nullable: true, length: 20 })
  uvnvNoilamviec: string | null;

  @Column("int", { name: "IdMucluong", nullable: true })
  idMucluong: number | null;

  @Column("numeric", {
    name: "uvnv_tienluong",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  uvnvTienluong: number | null;

  @Column("nvarchar", { name: "uv_ghichu", nullable: true, length: 4000 })
  uvGhichu: string | null;

  @Column("nvarchar", { name: "uvcm_bangcap", nullable: true, length: 4000 })
  uvcmBangcap: string | null;

  @Column("nvarchar", { name: "uvcm_kynang", nullable: true, length: 200 })
  uvcmKynang: string | null;

  @Column("nvarchar", {
    name: "uvcm_trinhdongoaingu",
    nullable: true,
    length: 400,
  })
  uvcmTrinhdongoaingu: string | null;

  @Column("nvarchar", {
    name: "uvcm_trinhdotinhoc",
    nullable: true,
    length: 400,
  })
  uvcmTrinhdotinhoc: string | null;

  @Column("int", { name: "uvcm_kinhnghiem", default: () => "(0)" })
  uvcmKinhnghiem: number;

  @Column("int", { name: "uv_solanxem", default: () => "(0)" })
  uvSolanxem: number;

  @Column("int", { name: "Interview", default: () => "(0)" })
  interview: number;

  @Column("int", { name: "Interviewed", default: () => "(0)" })
  interviewed: number;

  @Column("bit", { name: "uv_duyet", default: () => "(0)" })
  uvDuyet: boolean;

  @Column("bit", { name: "uv_hienthi", default: () => "(0)" })
  uvHienthi: boolean;

  @Column("bit", { name: "uvht_telephone", default: () => "(0)" })
  uvhtTelephone: boolean;

  @Column("bit", { name: "uvht_email", default: () => "(0)" })
  uvhtEmail: boolean;

  @Column("bit", { name: "uvht_address", default: () => "(0)" })
  uvhtAddress: boolean;

  @Column("datetime", { name: "CreatedDate", default: () => "getdate()" })
  createdDate: Date;

  @Column("varchar", {
    name: "CreatedBy",
    length: 50,
    default: () => "'system'",
  })
  createdBy: string;

  @Column("datetime", { name: "ModifiredDate", default: () => "getdate()" })
  modifiredDate: Date;

  @Column("varchar", {
    name: "ModifiredBy",
    length: 50,
    default: () => "'system'",
  })
  modifiredBy: string;

  @Column("varchar", { name: "uv_id", nullable: true, length: 50 })
  uvId: string | null;

  @Column("bit", { name: "NewsletterSubscription", default: () => "(0)" })
  newsletterSubscription: boolean;

  @Column("bit", { name: "JobsletterSubscription", default: () => "(0)" })
  jobsletterSubscription: boolean;

  @Column("bit", { name: "CoBHTN", nullable: true, default: () => "(0)" })
  coBhtn: boolean | null;

  @Column("nvarchar", { name: "SoNhaDuong", nullable: true, length: 50 })
  soNhaDuong: string | null;

  @Column("int", { name: "IdThanhPho", nullable: true })
  idThanhPho: number | null;

  @Column("varchar", { name: "IdTinh", nullable: true, length: 2 })
  idTinh: string | null;

  @Column("varchar", { name: "Idhuyen", nullable: true, length: 5 })
  idhuyen: string | null;

  @Column("varchar", { name: "Idxa", nullable: true, length: 8 })
  idxa: string | null;

  @Column("bigint", { name: "Idtv", nullable: true })
  idtv: string | null;

  @Column("varchar", { name: "MahoGD", nullable: true, length: 20 })
  mahoGd: string | null;

  @Column("nvarchar", { name: "FileCV", nullable: true, length: 255 })
  fileCv: string | null;

  @Column("int", { name: "DisplayOrder", nullable: true })
  displayOrder: number | null;

  @Column("datetime", { name: "Ngayduyet", nullable: true })
  ngayduyet: Date | null;

  @Column("varchar", { name: "IdNguonThuThap", nullable: true, length: 3 })
  idNguonThuThap: string | null;

  @Column("image", { name: "Avatar", nullable: true })
  avatar: Buffer | null;

  @Column("varchar", { name: "IdBacHoc", nullable: true, length: 4 })
  idBacHoc: string | null;

  @Column("nvarchar", { name: "Diachilienhe", nullable: true, length: 255 })
  diachilienhe: string | null;

  @Column("nvarchar", { name: "avatarUrl", nullable: true, length: 255 })
  avatarUrl: string | null;

  @Column("int", { name: "IdTinhMoi", default: () => "(0)" })
  idTinhMoi: number;

  @Column("int", { name: "IdxaMoi", default: () => "(0)" })
  idxaMoi: number;

  @Column("int", { name: "IdTongiao", default: () => "(0)" })
  idTongiao: number;

  @OneToMany(() => GtvlHoSo, (gtvlHoSo) => gtvlHoSo.idUngvien)
  gtvlHoSos: GtvlHoSo[];

  @ManyToOne(
    () => TblDmChucDanh,
    (tblDmChucDanh) => tblDmChucDanh.tblHoSoUngViens,
    { onUpdate: "CASCADE" }
  )
  @JoinColumn([
    { name: "uvnv_vitrimongmuon", referencedColumnName: "maChucDanh" },
  ])
  uvnvVitrimongmuon: TblDmChucDanh;

  @ManyToOne(
    () => TblDmDoiTuongChinhSach,
    (tblDmDoiTuongChinhSach) => tblDmDoiTuongChinhSach.tblHoSoUngViens,
    { onUpdate: "CASCADE" }
  )
  @JoinColumn([
    { name: "uv_doituongchinhsach", referencedColumnName: "dtcsId" },
  ])
  uvDoituongchinhsach: TblDmDoiTuongChinhSach;

  @ManyToOne(
    () => TblDmHinhThucDoanhNghiep,
    (tblDmHinhThucDoanhNghiep) => tblDmHinhThucDoanhNghiep.tblHoSoUngViens,
    { onUpdate: "CASCADE" }
  )
  @JoinColumn([
    { name: "uvnv_hinhthuccongty", referencedColumnName: "maHinhthuc" },
  ])
  uvnvHinhthuccongty: TblDmHinhThucDoanhNghiep;

  @ManyToOne(() => TblDmNganh, (tblDmNganh) => tblDmNganh.tblHoSoUngViens, {
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "uvnv_nganhnghe", referencedColumnName: "nganhId" }])
  uvnvNganhnghe: TblDmNganh;

  @ManyToOne(
    () => TblDmThoiGianLamViec,
    (tblDmThoiGianLamViec) => tblDmThoiGianLamViec.tblHoSoUngViens,
    { onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "uvnv_thoigian", referencedColumnName: "maThoigian" }])
  uvnvThoigian: TblDmThoiGianLamViec;

  @ManyToOne(
    () => TblDmTinhTrangTanTat,
    (tblDmTinhTrangTanTat) => tblDmTinhTrangTanTat.tblHoSoUngViens,
    { onUpdate: "CASCADE" }
  )
  @JoinColumn([
    { name: "uv_tinhtrangtantat", referencedColumnName: "tantatId" },
  ])
  uvTinhtrangtantat: TblDmTinhTrangTanTat;

  @ManyToOne(
    () => TblDmTrinhDoHocVan,
    (tblDmTrinhDoHocVan) => tblDmTrinhDoHocVan.tblHoSoUngViens,
    { onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "uvcm_trinhdo", referencedColumnName: "hocvanId" }])
  uvcmTrinhdo: TblDmTrinhDoHocVan;

  @ManyToOne(() => TblDmDanToc, (tblDmDanToc) => tblDmDanToc.tblHoSoUngViens, {
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "IdDanToc", referencedColumnName: "idDt" }])
  idDanToc: TblDmDanToc;

  @ManyToOne(
    () => TblDmTtHonNhan,
    (tblDmTtHonNhan) => tblDmTtHonNhan.tblHoSoUngViens,
    { onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "uv_honnhan", referencedColumnName: "idTtHonNhan" }])
  uvHonnhan: TblDmTtHonNhan;

  @OneToMany(() => TblM04Plin23, (tblM04Plin23) => tblM04Plin23.iduv)
  tblM04Plins: TblM04Plin23[];

  @OneToMany(() => TblMsgUngvien, (tblMsgUngvien) => tblMsgUngvien.idUngvien)
  tblMsgUngviens: TblMsgUngvien[];

  @OneToMany(
    () => TblPhongVanUngvien,
    (tblPhongVanUngvien) => tblPhongVanUngvien.idUngvien
  )
  tblPhongVanUngviens: TblPhongVanUngvien[];

  @OneToMany(
    () => TblUvDangkyVieclam,
    (tblUvDangkyVieclam) => tblUvDangkyVieclam.idUv
  )
  tblUvDangkyVieclams: TblUvDangkyVieclam[];

  @OneToMany(
    () => TblVieclamUngVien,
    (tblVieclamUngVien) => tblVieclamUngVien.iduv
  )
  tblVieclamUngViens: TblVieclamUngVien[];
}
