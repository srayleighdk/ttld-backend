import { Column, Entity, Index } from "typeorm";

@Index("PK_bhtnQDHocNghe", ["id"], { unique: true })
@Entity("bhtnQDHocNghe", { schema: "dbo" })
export class BhtnQdHocNghe {
  @Column("uniqueidentifier", { primary: true, name: "ID" })
  id: string;

  @Column("uniqueidentifier", { name: "IDHoSo", nullable: true })
  idHoSo: string | null;

  @Column("int", { name: "SoQDHTCTN", nullable: true })
  soQdhtctn: number | null;

  @Column("uniqueidentifier", { name: "IDKhoaDaoTao", nullable: true })
  idKhoaDaoTao: string | null;

  @Column("uniqueidentifier", { name: "IDCoSoDaoTao", nullable: true })
  idCoSoDaoTao: string | null;

  @Column("float", { name: "Sothangdaotao", nullable: true, precision: 53 })
  sothangdaotao: number | null;

  @Column("datetime", {
    name: "NgayDuKienHoc",
    nullable: true,
    default: () => "((1)/(1))/(1904)",
  })
  ngayDuKienHoc: Date | null;

  @Column("datetime", {
    name: "NgayKetThuc",
    nullable: true,
    default: () => "((1)/(1))/(1904)",
  })
  ngayKetThuc: Date | null;

  @Column("float", {
    name: "Sothanghotrohocnghe",
    nullable: true,
    precision: 53,
  })
  sothanghotrohocnghe: number | null;

  @Column("float", { name: "Muchotrohocnghe", nullable: true, precision: 53 })
  muchotrohocnghe: number | null;

  @Column("datetime", {
    name: "NgayDangKy",
    nullable: true,
    default: () => "((1)/(1))/(1904)",
  })
  ngayDangKy: Date | null;

  @Column("datetime", {
    name: "NgayHenTraKQ",
    nullable: true,
    default: () => "((1)/(1))/(1904)",
  })
  ngayHenTraKq: Date | null;

  @Column("datetime", { name: "NgayTao", nullable: true })
  ngayTao: Date | null;

  @Column("varchar", { name: "IDNguoitao", nullable: true, length: 50 })
  idNguoitao: string | null;

  @Column("nvarchar", { name: "CanBoTiepNhan", nullable: true, length: 250 })
  canBoTiepNhan: string | null;

  @Column("datetime", {
    name: "Ngaytinhhuong",
    nullable: true,
    default: () => "((1)/(1))/(1904)",
  })
  ngaytinhhuong: Date | null;

  @Column("varchar", { name: "IDNguoitinhhuong", nullable: true, length: 50 })
  idNguoitinhhuong: string | null;

  @Column("datetime", {
    name: "Ngaythamdinh",
    nullable: true,
    default: () => "((1)/(1))/(1904)",
  })
  ngaythamdinh: Date | null;

  @Column("varchar", { name: "IDNguoithamdinh", nullable: true, length: 50 })
  idNguoithamdinh: string | null;

  @Column("nvarchar", { name: "Noidungthamdinh", nullable: true, length: 200 })
  noidungthamdinh: string | null;

  @Column("datetime", {
    name: "Ngaytrinhky",
    nullable: true,
    default: () => "((1)/(1))/(1904)",
  })
  ngaytrinhky: Date | null;

  @Column("varchar", { name: "IDNguoitrinhky", nullable: true, length: 50 })
  idNguoitrinhky: string | null;

  @Column("datetime", {
    name: "Ngayky",
    nullable: true,
    default: () => "((1)/(1))/(1904)",
  })
  ngayky: Date | null;

  @Column("int", { name: "SoQD", nullable: true })
  soQd: number | null;

  @Column("varchar", { name: "IDNguoiKy", nullable: true, length: 50 })
  idNguoiKy: string | null;

  @Column("int", { name: "ID_NguoiTra", nullable: true })
  idNguoiTra: number | null;

  @Column("datetime", {
    name: "Ngaytra",
    nullable: true,
    default: () => "((1)/(1))/(1904)",
  })
  ngaytra: Date | null;

  @Column("int", { name: "PortalId", nullable: true })
  portalId: number | null;

  @Column("uniqueidentifier", { name: "IDVetinh", nullable: true })
  idVetinh: string | null;

  @Column("int", { name: "IDTrangThai", nullable: true })
  idTrangThai: number | null;

  @Column("int", { name: "NamQD", nullable: true })
  namQd: number | null;

  @Column("datetime", {
    name: "Ngaychuyentinhhuong",
    nullable: true,
    default: () => "((1)/(1))/(1904)",
  })
  ngaychuyentinhhuong: Date | null;

  @Column("datetime", {
    name: "Ngaychuyenthamdinh",
    nullable: true,
    default: () => "((1)/(1))/(1904)",
  })
  ngaychuyenthamdinh: Date | null;

  @Column("datetime", {
    name: "Ngaychuyentrinhky",
    nullable: true,
    default: () => "((1)/(1))/(1904)",
  })
  ngaychuyentrinhky: Date | null;

  @Column("datetime", {
    name: "Ngaychuyenbophantonghop",
    nullable: true,
    default: () => "((1)/(1))/(1904)",
  })
  ngaychuyenbophantonghop: Date | null;

  @Column("datetime", {
    name: "NgaynhanKetqua",
    nullable: true,
    default: () => "((1)/(1))/(1904)",
  })
  ngaynhanKetqua: Date | null;

  @Column("datetime", {
    name: "NgayChuyenTraKetQua",
    nullable: true,
    default: () => "((1)/(1))/(1904)",
  })
  ngayChuyenTraKetQua: Date | null;

  @Column("bigint", { name: "LmarkId", nullable: true })
  lmarkId: string | null;

  @Column("int", { name: "Sophieuhen", nullable: true })
  sophieuhen: number | null;
}
