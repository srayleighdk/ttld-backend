import {
  Column,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { TblDKySgd } from "./TblDKySgd";
import { TblDKySgduv } from "./TblDKySgduv";
import { TblDmPhienGdVetinh } from "./TblDmPhienGdVetinh";
import { TblTuyenDungInvite } from "./TblTuyenDungInvite";
import { TblUvDangkyVieclam } from "./TblUvDangkyVieclam";

@Index("PK_tb_dm_phiengiaodichvieclam", ["id"], { unique: true })
@Entity("tblDmPhienGiaoDich", { schema: "dbo" })
export class TblDmPhienGiaoDich {
  @PrimaryGeneratedColumn({ type: "int", name: "id" })
  id: number;

  @Column("nvarchar", { name: "pgd_ten", length: 300 })
  pgdTen: string;

  @Column("datetime", { name: "pgd_ngay" })
  pgdNgay: Date;

  @Column("varchar", { name: "pgd_gio", nullable: true, length: 8 })
  pgdGio: string | null;

  @Column("nvarchar", { name: "pgd_diadiem", nullable: true, length: 1024 })
  pgdDiadiem: string | null;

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

  @Column("bit", { name: "Duyet", default: () => "(0)" })
  duyet: boolean;

  @Column("nvarchar", { name: "Nguoiduyet", nullable: true, length: 50 })
  nguoiduyet: string | null;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;

  @Column("int", { name: "TongsoDNDK", nullable: true, default: () => "(0)" })
  tongsoDndk: number | null;

  @Column("int", { name: "SoDNPhongvan", nullable: true })
  soDnPhongvan: number | null;

  @Column("int", { name: "SoDNUyquyenPV", nullable: true })
  soDnUyquyenPv: number | null;

  @Column("int", { name: "TongNhucauTD", nullable: true })
  tongNhucauTd: number | null;

  @Column("int", { name: "Nhucautrongtinh", nullable: true })
  nhucautrongtinh: number | null;

  @Column("int", { name: "NhucauNgoaitinh", nullable: true })
  nhucauNgoaitinh: number | null;

  @Column("int", { name: "NhucauNgoainuoc", nullable: true })
  nhucauNgoainuoc: number | null;

  @Column("int", { name: "NhucauTDLDCotrinhdo", nullable: true })
  nhucauTdldCotrinhdo: number | null;

  @Column("int", { name: "NhucauTDPT", nullable: true })
  nhucauTdpt: number | null;

  @Column("int", {
    name: "SoUVDangkyPGD",
    nullable: true,
    default: () => "(0)",
  })
  soUvDangkyPgd: number | null;

  @Column("int", { name: "SoUVThamgiaPGD", nullable: true })
  soUvThamgiaPgd: number | null;

  @Column("int", { name: "SoUVDuoctuvan", nullable: true })
  soUvDuoctuvan: number | null;

  @Column("int", { name: "SoUVDuocPV", nullable: true })
  soUvDuocPv: number | null;

  @Column("int", { name: "SoUVDatsotuyen", nullable: true })
  soUvDatsotuyen: number | null;

  @Column("int", { name: "TrongdoUVNu", nullable: true })
  trongdoUvNu: number | null;

  @Column("int", { name: "SoLDCotrinhdoDatsotuyen", nullable: true })
  soLdCotrinhdoDatsotuyen: number | null;

  @Column("int", { name: "SoLDPTDatsotuyen", nullable: true })
  soLdptDatsotuyen: number | null;

  @Column("int", { name: "SoLDhenphongvan", nullable: true })
  soLDhenphongvan: number | null;

  @Column("int", { name: "SonguoiDKXKLD", nullable: true })
  songuoiDkxkld: number | null;

  @Column("int", { name: "SoketnoiThanhcong", nullable: true })
  soketnoiThanhcong: number | null;

  @Column("nvarchar", { name: "Ghichu", nullable: true, length: 1024 })
  ghichu: string | null;

  @Column("varchar", { name: "matinh", nullable: true, length: 2 })
  matinh: string | null;

  @OneToMany(() => TblDKySgd, (tblDKySgd) => tblDKySgd.dksgddmPhiengiaodichlan)
  tblDKySgds: TblDKySgd[];

  @OneToMany(() => TblDKySgduv, (tblDKySgduv) => tblDKySgduv.idPhienGd2)
  tblDKySgduvs: TblDKySgduv[];

  @OneToMany(
    () => TblDmPhienGdVetinh,
    (tblDmPhienGdVetinh) => tblDmPhienGdVetinh.idPgd
  )
  tblDmPhienGdVetinhs: TblDmPhienGdVetinh[];

  @OneToMany(
    () => TblTuyenDungInvite,
    (tblTuyenDungInvite) => tblTuyenDungInvite.idPhienGd
  )
  tblTuyenDungInvites: TblTuyenDungInvite[];

  @OneToMany(
    () => TblUvDangkyVieclam,
    (tblUvDangkyVieclam) => tblUvDangkyVieclam.idPgd
  )
  tblUvDangkyVieclams: TblUvDangkyVieclam[];
}
