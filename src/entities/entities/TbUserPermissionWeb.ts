import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { TbMenuAdmin } from "./TbMenuAdmin";

@Index("PK_tbUserPermissionWeb", ["userName", "idMenu"], { unique: true })
@Entity("tbUserPermissionWeb", { schema: "dbo" })
export class TbUserPermissionWeb {
  @Column("varchar", { primary: true, name: "UserName", length: 50 })
  userName: string;

  @Column("int", { primary: true, name: "IdMenu" })
  idMenu: number;

  @Column("bit", { name: "ExecuteSelect", default: () => "(0)" })
  executeSelect: boolean;

  @Column("bit", { name: "ExecuteInsert", default: () => "(0)" })
  executeInsert: boolean;

  @Column("bit", { name: "ExecuteUpdate", default: () => "(0)" })
  executeUpdate: boolean;

  @Column("bit", { name: "ExecuteDelete", default: () => "(0)" })
  executeDelete: boolean;

  @Column("bit", { name: "ExecuteDuyet", default: () => "(0)" })
  executeDuyet: boolean;

  @ManyToOne(
    () => TbMenuAdmin,
    (tbMenuAdmin) => tbMenuAdmin.tbUserPermissionWebs,
    { onDelete: "CASCADE", onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "IdMenu", referencedColumnName: "idMenu" }])
  idMenu2: TbMenuAdmin;
}
