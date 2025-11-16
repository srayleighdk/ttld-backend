import { Column, Entity, Index } from "typeorm";

@Index("PK_tblDmQGXKLD", ["maquocgia"], { unique: true })
@Entity("tblDmQGXKLD", { schema: "dbo" })
export class TblDmQgxkld {
  @Column("int", { primary: true, name: "maquocgia" })
  maquocgia: number;

  @Column("nvarchar", { name: "tenquocgia", length: 255 })
  tenquocgia: string;

  @Column("varchar", { name: "viettat", nullable: true, length: 5 })
  viettat: string | null;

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
}
