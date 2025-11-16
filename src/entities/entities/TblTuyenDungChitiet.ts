import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { TblDmBacDaoTaoC2 } from "./TblDmBacDaoTaoC2";
import { TblTuyenDung } from "./TblTuyenDung";

@Index("PK_tblTuyenDungChitiet", ["id", "idTuyenDung"], { unique: true })
@Entity("tblTuyenDungChitiet", { schema: "dbo" })
export class TblTuyenDungChitiet {
  @Column("int", { primary: true, name: "Id" })
  id: number;

  @Column("bigint", { primary: true, name: "IdTuyenDung" })
  idTuyenDung: string;

  @Column("nvarchar", { name: "TenNghe", nullable: true, length: 255 })
  tenNghe: string | null;

  @Column("int", { name: "IdChucdanh" })
  idChucdanh: number;

  @Column("int", { name: "Soluongtd", default: () => "(0)" })
  soluongtd: number;

  @Column("int", { name: "Nam", default: () => "(0)" })
  nam: number;

  @Column("int", { name: "Nu", default: () => "(0)" })
  nu: number;

  @Column("int", { name: "DisplayOrder", default: () => "(0)" })
  displayOrder: number;

  @Column("bit", { name: "Status" })
  status: boolean;

  @ManyToOne(
    () => TblDmBacDaoTaoC2,
    (tblDmBacDaoTaoC2) => tblDmBacDaoTaoC2.tblTuyenDungChitiets,
    { onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "Idc2", referencedColumnName: "idc2" }])
  idc: TblDmBacDaoTaoC2;

  @ManyToOne(
    () => TblTuyenDung,
    (tblTuyenDung) => tblTuyenDung.tblTuyenDungChitiets,
    { onDelete: "CASCADE", onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "IdTuyenDung", referencedColumnName: "idTuyenDung" }])
  idTuyenDung2: TblTuyenDung;
}
