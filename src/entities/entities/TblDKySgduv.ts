import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { TblDmPhienGiaoDich } from "./TblDmPhienGiaoDich";

@Index("PK_tblDKySGDUV", ["idUngvien", "idPhienGd"], { unique: true })
@Entity("tblDKySGDUV", { schema: "dbo" })
export class TblDKySgduv {
  @Column("bigint", { primary: true, name: "IdUngvien" })
  idUngvien: string;

  @Column("int", { primary: true, name: "IdPhienGD" })
  idPhienGd: number;

  @Column("datetime", { name: "Ngaydk", default: () => "getdate()" })
  ngaydk: Date;

  @Column("datetime", { name: "NgayPGD", default: () => "getdate()" })
  ngayPgd: Date;

  @Column("varchar", { name: "ListIdDN", nullable: true, length: 255 })
  listIdDn: string | null;

  @Column("nvarchar", { name: "Tieude", nullable: true, length: 500 })
  tieude: string | null;

  @Column("nvarchar", { name: "Noidung", nullable: true })
  noidung: string | null;

  @Column("nvarchar", { name: "Email", nullable: true, length: 255 })
  email: string | null;

  @Column("nvarchar", { name: "Filemail", nullable: true, length: 255 })
  filemail: string | null;

  @Column("bit", { name: "Duyet", default: () => "(0)" })
  duyet: boolean;

  @Column("int", { name: "Status", default: () => "(0)" })
  status: number;

  @Column("bit", { name: "IsThamgia", default: () => "(0)" })
  isThamgia: boolean;

  @Column("int", { name: "DisplayOrder", default: () => "(0)" })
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

  @Column("bit", { name: "IsCoPV", default: () => "(0)" })
  isCoPv: boolean;

  @Column("int", { name: "IdKetqua", default: () => "(0)" })
  idKetqua: number;

  @ManyToOne(
    () => TblDmPhienGiaoDich,
    (tblDmPhienGiaoDich) => tblDmPhienGiaoDich.tblDKySgduvs,
    { onDelete: "CASCADE", onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "IdPhienGD", referencedColumnName: "id" }])
  idPhienGd2: TblDmPhienGiaoDich;
}
