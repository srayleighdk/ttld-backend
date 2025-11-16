import { Column, Entity, Index, OneToMany } from "typeorm";
import { TblNtdPermission } from "./TblNtdPermission";

@Index("PK_tblNTDMenu", ["idMenu"], { unique: true })
@Entity("tblNTDMenu", { schema: "dbo" })
export class TblNtdMenu {
  @Column("int", { primary: true, name: "IdMenu" })
  idMenu: number;

  @Column("nvarchar", { name: "MenuName", length: 255 })
  menuName: string;

  @Column("varchar", { name: "IdController", length: 50 })
  idController: string;

  @Column("varchar", { name: "IdAction", nullable: true, length: 50 })
  idAction: string | null;

  @Column("nvarchar", { name: "ControllerActive", nullable: true, length: 500 })
  controllerActive: string | null;

  @Column("int", { name: "DisplayOrder", default: () => "(0)" })
  displayOrder: number;

  @Column("varchar", {
    name: "Fontawesome",
    nullable: true,
    length: 255,
    default: () => "'fa fa-list-alt'",
  })
  fontawesome: string | null;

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

  @Column("bit", { name: "isDefault", default: () => "(0)" })
  isDefault: boolean;

  @OneToMany(
    () => TblNtdPermission,
    (tblNtdPermission) => tblNtdPermission.idMenu2
  )
  tblNtdPermissions: TblNtdPermission[];
}
