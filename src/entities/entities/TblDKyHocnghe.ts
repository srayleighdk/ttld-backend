import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { TblDmNoiDaotao } from "./TblDmNoiDaotao";
import { TblDmNgheDaoTao } from "./TblDmNgheDaoTao";

@Index("PK_tblDKyHocnghe", ["id"], { unique: true })
@Entity("tblDKyHocnghe", { schema: "dbo" })
export class TblDKyHocnghe {
  @PrimaryGeneratedColumn({ type: "bigint", name: "Id" })
  id: string;

  @Column("int", { name: "Idloai", nullable: true })
  idloai: number | null;

  @Column("datetime", { name: "Ngaydangky", default: () => "getdate()" })
  ngaydangky: Date;

  @Column("uniqueidentifier", { name: "IdHoSo", nullable: true })
  idHoSo: string | null;

  @Column("bigint", { name: "IdDN" })
  idDn: string;

  @Column("bigint", { name: "IdUV" })
  idUv: string;

  @Column("nvarchar", { name: "HoTen", length: 50 })
  hoTen: string;

  @Column("datetime", { name: "Ngaysinh", nullable: true })
  ngaysinh: Date | null;

  @Column("int", { name: "IdGioitinh", nullable: true })
  idGioitinh: number | null;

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

  @Column("int", { name: "IdDoituongCS", nullable: true })
  idDoituongCs: number | null;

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

  @Column("int", { name: "SoThangHocNghe", nullable: true })
  soThangHocNghe: number | null;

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

  @Column("varchar", { name: "SoQDNghe", nullable: true, length: 50 })
  soQdNghe: string | null;

  @Column("datetime", { name: "NgayQDNghe", nullable: true })
  ngayQdNghe: Date | null;

  @Column("datetime", { name: "Ngaybatdau", nullable: true })
  ngaybatdau: Date | null;

  @Column("datetime", { name: "Ngayketthuc", nullable: true })
  ngayketthuc: Date | null;

  @Column("varchar", { name: "Thuchoc", nullable: true, length: 30 })
  thuchoc: string | null;

  @Column("nvarchar", { name: "Nguoiky", nullable: true, length: 50 })
  nguoiky: string | null;

  @Column("numeric", {
    name: "Hocphi",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  hocphi: number | null;

  @Column("numeric", {
    name: "Tienhotro",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  tienhotro: number | null;

  @Column("nvarchar", { name: "Ghichu", nullable: true, length: 255 })
  ghichu: string | null;

  @Column("int", { name: "IdKhoadaotao", nullable: true })
  idKhoadaotao: number | null;

  @Column("uniqueidentifier", { name: "IdVetinh", nullable: true })
  idVetinh: string | null;

  @ManyToOne(
    () => TblDmNoiDaotao,
    (tblDmNoiDaotao) => tblDmNoiDaotao.tblDKyHocnghes
  )
  @JoinColumn([{ name: "IdCosodaotao", referencedColumnName: "id" }])
  idCosodaotao: TblDmNoiDaotao;

  @ManyToOne(
    () => TblDmNgheDaoTao,
    (tblDmNgheDaoTao) => tblDmNgheDaoTao.tblDKyHocnghes
  )
  @JoinColumn([{ name: "IdNghedaotao", referencedColumnName: "id" }])
  idNghedaotao: TblDmNgheDaoTao;
}
