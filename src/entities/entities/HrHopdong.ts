import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { Hrdmloaihd } from "./Hrdmloaihd";
import { TblM28Biendong } from "./TblM28Biendong";

@Index("PK_hrHopdong", ["id"], { unique: true })
@Entity("hrHopdong", { schema: "dbo" })
export class HrHopdong {
  @Column("int", { primary: true, name: "Id" })
  id: number;

  @Column("bigint", { name: "IdDoanhNghiep" })
  idDoanhNghiep: string;

  @Column("varchar", { name: "Manv", length: 15 })
  manv: string;

  @Column("nvarchar", { name: "Sohd", length: 50 })
  sohd: string;

  @Column("nvarchar", { name: "Tenhd", nullable: true, length: 255 })
  tenhd: string | null;

  @Column("datetime", { name: "Ngaylap", default: () => "getdate()" })
  ngaylap: Date;

  @Column("datetime", { name: "Ngayhd", default: () => "getdate()" })
  ngayhd: Date;

  @Column("datetime", { name: "Ngaybatdau", default: () => "getdate()" })
  ngaybatdau: Date;

  @Column("bit", { name: "IsThuviec", default: () => "(0)" })
  isThuviec: boolean;

  @Column("datetime", { name: "Tungay", default: () => "getdate()" })
  tungay: Date;

  @Column("datetime", { name: "Denngay", default: () => "getdate()" })
  denngay: Date;

  @Column("datetime", { name: "NgayChinhthuc", default: () => "getdate()" })
  ngayChinhthuc: Date;

  @Column("nvarchar", { name: "Noilamviec", length: 255 })
  noilamviec: string;

  @Column("nvarchar", { name: "Vitri", length: 255 })
  vitri: string;

  @Column("numeric", {
    name: "Luongthuviec",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  luongthuviec: number | null;

  @Column("numeric", {
    name: "Luongchinh",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  luongchinh: number | null;

  @Column("numeric", {
    name: "LuongKPI",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  luongKpi: number | null;

  @Column("numeric", {
    name: "TyleDat",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  tyleDat: number | null;

  @Column("nvarchar", { name: "Quyenloi", nullable: true })
  quyenloi: string | null;

  @Column("nvarchar", { name: "Nghiavu", nullable: true })
  nghiavu: string | null;

  @Column("nvarchar", { name: "Ghichu", nullable: true })
  ghichu: string | null;

  @Column("nvarchar", { name: "FilePath", nullable: true, length: 500 })
  filePath: string | null;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;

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
    default: () => "N'system'",
  })
  modifiredBy: string;

  @Column("nvarchar", { name: "thoigianhd", nullable: true, length: 255 })
  thoigianhd: string | null;

  @Column("int", { name: "songaychuan", default: () => "(26)" })
  songaychuan: number;

  @Column("numeric", {
    name: "LuongChinhNgay",
    nullable: true,
    precision: 29,
    scale: 11,
  })
  luongChinhNgay: number | null;

  @Column("numeric", {
    name: "LuongThuviecNgay",
    nullable: true,
    precision: 29,
    scale: 11,
  })
  luongThuviecNgay: number | null;

  @Column("numeric", {
    name: "LuongBH",
    precision: 18,
    scale: 0,
    default: () => "(0)",
  })
  luongBh: number;

  @Column("numeric", {
    name: "TyleBH",
    precision: 6,
    scale: 2,
    default: () => "(0)",
  })
  tyleBh: number;

  @Column("numeric", {
    name: "TienBHNLD",
    nullable: true,
    precision: 31,
    scale: 7,
  })
  tienBhnld: number | null;

  @Column("bit", { name: "IsParttime", default: () => "(0)" })
  isParttime: boolean;

  @Column("nvarchar", { name: "Thoigianlamviec", nullable: true, length: 255 })
  thoigianlamviec: string | null;

  @ManyToOne(() => Hrdmloaihd, (hrdmloaihd) => hrdmloaihd.hrHopdongs, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "Idloaihd", referencedColumnName: "id" }])
  idloaihd: Hrdmloaihd;

  @ManyToOne(
    () => TblM28Biendong,
    (tblM28Biendong) => tblM28Biendong.hrHopdongs,
    { onDelete: "CASCADE", onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "Idphieu", referencedColumnName: "idphieu" }])
  idphieu: TblM28Biendong;
}
