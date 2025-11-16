import { Column, Entity, Index } from "typeorm";

@Index("PK_tblDKyHocnghe", ["id"], { unique: true })
@Entity("tblDKyHocnghe", { schema: "dbo" })
export class TblDKyHocnghe {
  @Column("bigint", { primary: true, name: "Id" })
  id: string;

  @Column("int", { name: "Idloai", nullable: true })
  idloai: number | null;

  @Column("datetime", { name: "Ngaydangky", default: () => "getdate()" })
  ngaydangky: Date;

  @Column("uniqueidentifier", { name: "IdHoSo", nullable: true })
  idHoSo: string | null;

  @Column("uniqueidentifier", { name: "IdUV" })
  idUv: string;

  @Column("nvarchar", { name: "HoTen", length: 50 })
  hoTen: string;

  @Column("varchar", { name: "SoCMND", length: 16 })
  soCmnd: string;

  @Column("datetime", { name: "Ngaycap", nullable: true })
  ngaycap: Date | null;

  @Column("nvarchar", { name: "Noicap", nullable: true, length: 255 })
  noicap: string | null;

  @Column("varchar", { name: "SoBHXH", nullable: true, length: 20 })
  soBhxh: string | null;

  @Column("nvarchar", { name: "DiaChiThuongTru", nullable: true, length: 255 })
  diaChiThuongTru: string | null;

  @Column("nvarchar", { name: "DiaChiHienTai", nullable: true, length: 255 })
  diaChiHienTai: string | null;

  @Column("nvarchar", { name: "SoDienThoai", nullable: true, length: 255 })
  soDienThoai: string | null;

  @Column("int", { name: "SoQDHTCTN", nullable: true })
  soQdhtctn: number | null;

  @Column("datetime", { name: "Ngayky", nullable: true })
  ngayky: Date | null;

  @Column("int", { name: "SoThangHuong", nullable: true })
  soThangHuong: number | null;

  @Column("datetime", { name: "HuongTuNgay", nullable: true })
  huongTuNgay: Date | null;

  @Column("datetime", { name: "HuongDenNgay", nullable: true })
  huongDenNgay: Date | null;

  @Column("int", { name: "SoThangDong", nullable: true })
  soThangDong: number | null;

  @Column("int", { name: "IdNghedaotao", nullable: true })
  idNghedaotao: number | null;

  @Column("int", { name: "SoThangHocNghe", nullable: true })
  soThangHocNghe: number | null;

  @Column("uniqueidentifier", { name: "IdCosodaotao", nullable: true })
  idCosodaotao: string | null;

  @Column("int", { name: "DisplayOrder", default: () => "(1)" })
  displayOrder: number;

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

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;

  @Column("bit", { name: "Duyetdangky", default: () => "(1)" })
  duyetdangky: boolean;

  @Column("int", { name: "IdDoituongCS", nullable: true })
  idDoituongCs: number | null;
}
