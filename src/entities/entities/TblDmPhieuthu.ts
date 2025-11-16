import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { TblDmchungtu } from "./TblDmchungtu";

@Index("PK_tblDmPhieuthu", ["sophieu"], { unique: true })
@Entity("tblDmPhieuthu", { schema: "dbo" })
export class TblDmPhieuthu {
  @Column("bigint", { primary: true, name: "sophieu" })
  sophieu: string;

  @Column("datetime", { name: "ngay" })
  ngay: Date;

  @Column("int", { name: "IdGoi", nullable: true })
  idGoi: number | null;

  @Column("bigint", { name: "IdKhach" })
  idKhach: string;

  @Column("nvarchar", { name: "NguoiNopTien", nullable: true, length: 255 })
  nguoiNopTien: string | null;

  @Column("nvarchar", { name: "Diengiai", nullable: true, length: 255 })
  diengiai: string | null;

  @Column("int", { name: "Sotintuyendung", default: () => "(0)" })
  sotintuyendung: number;

  @Column("numeric", {
    name: "Sotien",
    precision: 18,
    scale: 0,
    default: () => "(0)",
  })
  sotien: number;

  @Column("nvarchar", { name: "NguoiThuTien", nullable: true, length: 50 })
  nguoiThuTien: string | null;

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

  @Column("varchar", { name: "ListIdTuyendung", nullable: true, length: 255 })
  listIdTuyendung: string | null;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;

  @Column("bit", { name: "IsDanoptien", default: () => "(0)" })
  isDanoptien: boolean;

  @Column("bit", { name: "IsDanhantien", default: () => "(0)" })
  isDanhantien: boolean;

  @Column("nvarchar", { name: "Ghichu", nullable: true, length: 255 })
  ghichu: string | null;

  @ManyToOne(
    () => TblDmchungtu,
    (tblDmchungtu) => tblDmchungtu.tblDmPhieuthus,
    { onDelete: "CASCADE", onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "IdChungtu", referencedColumnName: "idChungtu" }])
  idChungtu: TblDmchungtu;
}
