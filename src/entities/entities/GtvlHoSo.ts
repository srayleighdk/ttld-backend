import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { TblHoSoUngVien } from "./TblHoSoUngVien";

@Index("PK_GTVLHoSo", ["id"], { unique: true })
@Entity("GTVLHoSo", { schema: "dbo" })
export class GtvlHoSo {
  @Column("uniqueidentifier", { primary: true, name: "Id" })
  id: string;

  @Column("varchar", { name: "NguoiNhan", nullable: true, length: 50 })
  nguoiNhan: string | null;

  @Column("uniqueidentifier", { name: "IdNoiNhan", nullable: true })
  idNoiNhan: string | null;

  @Column("nvarchar", { name: "HoTen", nullable: true, length: 100 })
  hoTen: string | null;

  @Column("nvarchar", { name: "NgaySinh", nullable: true, length: 10 })
  ngaySinh: string | null;

  @Column("bit", { name: "GioiTinh", default: () => "(0)" })
  gioiTinh: boolean;

  @Column("varchar", { name: "CMND", nullable: true, length: 16 })
  cmnd: string | null;

  @Column("datetime", { name: "NgayCapCMND", nullable: true })
  ngayCapCmnd: Date | null;

  @Column("int", { name: "IdNoiCapCMND", nullable: true })
  idNoiCapCmnd: number | null;

  @Column("nvarchar", { name: "SoSoBHXH", nullable: true, length: 20 })
  soSoBhxh: string | null;

  @Column("nvarchar", { name: "Email", nullable: true, length: 100 })
  email: string | null;

  @Column("nvarchar", { name: "SDT", nullable: true, length: 20 })
  sdt: string | null;

  @Column("int", { name: "IdTonGiao", nullable: true })
  idTonGiao: number | null;

  @Column("int", { name: "IdDanToc", nullable: true })
  idDanToc: number | null;

  @Column("nvarchar", { name: "TaiKhoan", nullable: true, length: 100 })
  taiKhoan: string | null;

  @Column("int", { name: "IdNganHang", nullable: true })
  idNganHang: number | null;

  @Column("int", { name: "IdTinhThuongTru", nullable: true })
  idTinhThuongTru: number | null;

  @Column("int", { name: "IdHuyenThuongTru", nullable: true })
  idHuyenThuongTru: number | null;

  @Column("int", { name: "IdXaThuongTru", nullable: true })
  idXaThuongTru: number | null;

  @Column("nvarchar", { name: "DiaChiThuongTru", nullable: true, length: 100 })
  diaChiThuongTru: string | null;

  @Column("int", { name: "IdTinhHienTai", nullable: true })
  idTinhHienTai: number | null;

  @Column("int", { name: "IdHuyenHienTai", nullable: true })
  idHuyenHienTai: number | null;

  @Column("int", { name: "IdXaHienTai", nullable: true })
  idXaHienTai: number | null;

  @Column("nvarchar", { name: "DiaChiHienTai", nullable: true, length: 100 })
  diaChiHienTai: string | null;

  @Column("nvarchar", { name: "SucKhoe", nullable: true, length: 100 })
  sucKhoe: string | null;

  @Column("int", { name: "ChieuCao", nullable: true })
  chieuCao: number | null;

  @Column("float", { name: "CanNang", nullable: true, precision: 53 })
  canNang: number | null;

  @Column("varchar", { name: "GDPhoThong", nullable: true, length: 10 })
  gdPhoThong: string | null;

  @Column("int", { name: "IdNghe", nullable: true })
  idNghe: number | null;

  @Column("int", { name: "IdNgoaiNgu", nullable: true })
  idNgoaiNgu: number | null;

  @Column("int", { name: "IdTrinhDoNgoaiNgu", nullable: true })
  idTrinhDoNgoaiNgu: number | null;

  @Column("int", { name: "IdTinHoc", nullable: true })
  idTinHoc: number | null;

  @Column("int", { name: "IdTrinhDoTinHoc", nullable: true })
  idTrinhDoTinHoc: number | null;

  @Column("nvarchar", { name: "KhaNangNoiTroi", nullable: true })
  khaNangNoiTroi: string | null;

  @Column("float", { name: "MucLuong", nullable: true, precision: 53 })
  mucLuong: number | null;

  @Column("nvarchar", { name: "LyDoNghiViec", nullable: true, length: 100 })
  lyDoNghiViec: string | null;

  @Column("nvarchar", { name: "DaTimViecTai", nullable: true, length: 100 })
  daTimViecTai: string | null;

  @Column("bit", { name: "TuVanFapLuat", default: () => "(0)" })
  tuVanFapLuat: boolean;

  @Column("bit", { name: "TuVanViecLam", default: () => "(0)" })
  tuVanViecLam: boolean;

  @Column("bit", { name: "TuVanBHTN", default: () => "(0)" })
  tuVanBhtn: boolean;

  @Column("bit", { name: "TuVanKhac", default: () => "(0)" })
  tuVanKhac: boolean;

  @Column("int", { name: "GTVLViTri", default: () => "(0)" })
  gtvlViTri: number;

  @Column("int", { name: "GTVLMucLuong", nullable: true })
  gtvlMucLuong: number | null;

  @Column("int", { name: "GTVLNoiLamViecMongmuon_Tinh", nullable: true })
  gtvlNoiLamViecMongmuonTinh: number | null;

  @Column("int", { name: "GTVLNoiLamViecMongmuon_Huyen", nullable: true })
  gtvlNoiLamViecMongmuonHuyen: number | null;

  @Column("int", { name: "GTVLNoiLamViecMongmuon_Xa", nullable: true })
  gtvlNoiLamViecMongmuonXa: number | null;

  @Column("int", { name: "GTVLLoaiHinhDoanhNghiep", nullable: true })
  gtvlLoaiHinhDoanhNghiep: number | null;

  @Column("int", { name: "GTVLNganhngheMongmuon", nullable: true })
  gtvlNganhngheMongmuon: number | null;

  @Column("nvarchar", { name: "GTVLKhac", nullable: true, length: 500 })
  gtvlKhac: string | null;

  @Column("int", { name: "TrangThaiHoSo", nullable: true })
  trangThaiHoSo: number | null;

  @Column("int", { name: "TrangThaiTuVan", nullable: true })
  trangThaiTuVan: number | null;

  @Column("datetime", { name: "NgayDangKy", nullable: true })
  ngayDangKy: Date | null;

  @Column("datetime", { name: "CreatedDate", default: () => "getdate()" })
  createdDate: Date;

  @Column("datetime", { name: "ModifiredDate", default: () => "getdate()" })
  modifiredDate: Date;

  @Column("varchar", {
    name: "CreatedBy",
    length: 50,
    default: () => "'System'",
  })
  createdBy: string;

  @Column("varchar", {
    name: "ModifiredBy",
    length: 50,
    default: () => "'System'",
  })
  modifiredBy: string;

  @Column("int", { name: "PortalId", nullable: true })
  portalId: number | null;

  @Column("bit", { name: "ConhucauGTVL", default: () => "(0)" })
  conhucauGtvl: boolean;

  @Column("datetime", { name: "NgaydangkyGTVL", default: () => "getdate()" })
  ngaydangkyGtvl: Date;

  @Column("bit", { name: "isMovedToCSDL", default: () => "(0)" })
  isMovedToCsdl: boolean;

  @Column("nvarchar", { name: "Kynangnghe", nullable: true, length: 200 })
  kynangnghe: string | null;

  @Column("nvarchar", { name: "Dieukienlamviec", nullable: true, length: 300 })
  dieukienlamviec: string | null;

  @Column("bigint", { name: "IdphieuM02", nullable: true })
  idphieuM02: string | null;

  @Column("int", { name: "IdTinhTTMoi", default: () => "(0)" })
  idTinhTtMoi: number;

  @Column("int", { name: "IdXaTTMoi", default: () => "(0)" })
  idXaTtMoi: number;

  @Column("int", { name: "IdTinhHTMoi", default: () => "(0)" })
  idTinhHtMoi: number;

  @Column("int", { name: "IdXaHTMoi", default: () => "(0)" })
  idXaHtMoi: number;

  @Column("uniqueidentifier", { name: "IdHoso", nullable: true })
  idHoso: string | null;

  @Column("uniqueidentifier", { name: "ID_Vetinh", nullable: true })
  idVetinh: string | null;

  @Column("int", { name: "NoiLamViecMMTinhMoi", default: () => "(-1)" })
  noiLamViecMmTinhMoi: number;

  @Column("int", { name: "NoiLamViecMMXaMoi", default: () => "(-1)" })
  noiLamViecMmXaMoi: number;

  @ManyToOne(
    () => TblHoSoUngVien,
    (tblHoSoUngVien) => tblHoSoUngVien.gtvlHoSos,
    { onDelete: "CASCADE", onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "IdUngvien", referencedColumnName: "id" }])
  idUngvien: TblHoSoUngVien;
}
