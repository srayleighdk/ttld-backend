import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { TblNhaTuyenDung } from "./TblNhaTuyenDung";
import { TblNtdMenu } from "./TblNtdMenu";

@Index("PK_tblNTDPermission", ["idDoanhNghiep", "idMenu"], { unique: true })
@Entity("tblNTDPermission", { schema: "dbo" })
export class TblNtdPermission {
  @Column("bigint", { primary: true, name: "IdDoanhNghiep" })
  idDoanhNghiep: string;

  @Column("varchar", { name: "username", length: 50 })
  username: string;

  @Column("int", { primary: true, name: "IdMenu" })
  idMenu: number;

  @Column("bit", { name: "ExecuteSelect", default: () => "(0)" })
  executeSelect: boolean;

  @Column("bit", { name: "ExecuteProcess", default: () => "(0)" })
  executeProcess: boolean;

  @ManyToOne(
    () => TblNhaTuyenDung,
    (tblNhaTuyenDung) => tblNhaTuyenDung.tblNtdPermissions,
    { onDelete: "CASCADE", onUpdate: "CASCADE" }
  )
  @JoinColumn([
    { name: "IdDoanhNghiep", referencedColumnName: "idDoanhNghiep" },
  ])
  idDoanhNghiep2: TblNhaTuyenDung;

  @ManyToOne(() => TblNtdMenu, (tblNtdMenu) => tblNtdMenu.tblNtdPermissions, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "IdMenu", referencedColumnName: "idMenu" }])
  idMenu2: TblNtdMenu;
}
