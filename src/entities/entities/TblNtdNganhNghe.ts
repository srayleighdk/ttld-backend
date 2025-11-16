import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { TblNhaTuyenDung } from "./TblNhaTuyenDung";

@Index("PK_tblNTDNganhNghe", ["idNganh"], { unique: true })
@Entity("tblNTDNganhNghe", { schema: "dbo" })
export class TblNtdNganhNghe {
  @Column("int", { primary: true, name: "IdNganh" })
  idNganh: number;

  @Column("varchar", { name: "Manganh", length: 20 })
  manganh: string;

  @Column("nvarchar", { name: "TenNganh", length: 500 })
  tenNganh: string;

  @Column("int", { name: "DisplayOrder", default: () => "(0)" })
  displayOrder: number;

  @Column("datetime", { name: "CreatedDate", default: () => "getdate()" })
  createdDate: Date;

  @Column("varchar", {
    name: "CreatedBy",
    length: 50,
    default: () => "'System'",
  })
  createdBy: string;

  @Column("datetime", { name: "ModifiredDate", default: () => "getdate()" })
  modifiredDate: Date;

  @Column("nvarchar", {
    name: "ModifiredBy",
    length: 50,
    default: () => "N'System'",
  })
  modifiredBy: string;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;

  @ManyToOne(
    () => TblNhaTuyenDung,
    (tblNhaTuyenDung) => tblNhaTuyenDung.tblNtdNganhNghes,
    { onDelete: "CASCADE", onUpdate: "CASCADE" }
  )
  @JoinColumn([
    { name: "IdDoanhNghiep", referencedColumnName: "idDoanhNghiep" },
  ])
  idDoanhNghiep: TblNhaTuyenDung;
}
