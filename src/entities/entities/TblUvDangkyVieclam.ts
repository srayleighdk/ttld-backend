import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { TblDmPhienGiaoDich } from "./TblDmPhienGiaoDich";
import { TblDmChucDanh } from "./TblDmChucDanh";
import { TblTuyenDung } from "./TblTuyenDung";
import { TblDmNganh } from "./TblDmNganh";
import { TblHoSoUngVien } from "./TblHoSoUngVien";
import { TblNhaTuyenDung } from "./TblNhaTuyenDung";

@Index("PK_tblUVDangkyVieclam", ["id"], { unique: true })
@Entity("tblUVDangkyVieclam", { schema: "dbo" })
export class TblUvDangkyVieclam {
  @PrimaryGeneratedColumn({ type: "bigint", name: "Id" })
  id: string;

  @Column("nvarchar", { name: "MotaYeucau", nullable: true, length: 4000 })
  motaYeucau: string | null;

  @Column("nvarchar", { name: "MotaNangluc", nullable: true, length: 4000 })
  motaNangluc: string | null;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;

  @Column("datetime", { name: "Ngaydk", default: () => "getdate()" })
  ngaydk: Date;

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

  @Column("bit", { name: "IsPhongvan", default: () => "(0)" })
  isPhongvan: boolean;

  @Column("int", { name: "IdKetqua", default: () => "(0)" })
  idKetqua: number;

  @Column("nvarchar", { name: "LydoCancel", nullable: true, length: 500 })
  lydoCancel: string | null;

  @ManyToOne(
    () => TblDmPhienGiaoDich,
    (tblDmPhienGiaoDich) => tblDmPhienGiaoDich.tblUvDangkyVieclams
  )
  @JoinColumn([{ name: "IdPGD", referencedColumnName: "id" }])
  idPgd: TblDmPhienGiaoDich;

  @ManyToOne(
    () => TblDmChucDanh,
    (tblDmChucDanh) => tblDmChucDanh.tblUvDangkyVieclams
  )
  @JoinColumn([{ name: "IdVitriMM", referencedColumnName: "maChucDanh" }])
  idVitriMm: TblDmChucDanh;

  @ManyToOne(
    () => TblTuyenDung,
    (tblTuyenDung) => tblTuyenDung.tblUvDangkyVieclams
  )
  @JoinColumn([{ name: "IdTuyenDung", referencedColumnName: "idTuyenDung" }])
  idTuyenDung: TblTuyenDung;

  @ManyToOne(() => TblDmNganh, (tblDmNganh) => tblDmNganh.tblUvDangkyVieclams)
  @JoinColumn([{ name: "IdNganhUV", referencedColumnName: "nganhId" }])
  idNganhUv: TblDmNganh;

  @ManyToOne(
    () => TblHoSoUngVien,
    (tblHoSoUngVien) => tblHoSoUngVien.tblUvDangkyVieclams,
    { onDelete: "CASCADE", onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "IdUV", referencedColumnName: "id" }])
  idUv: TblHoSoUngVien;

  @ManyToOne(
    () => TblNhaTuyenDung,
    (tblNhaTuyenDung) => tblNhaTuyenDung.tblUvDangkyVieclams,
    { onDelete: "CASCADE", onUpdate: "CASCADE" }
  )
  @JoinColumn([
    { name: "IdDoanhNghiep", referencedColumnName: "idDoanhNghiep" },
  ])
  idDoanhNghiep: TblNhaTuyenDung;
}
