import { Column, Entity, Index } from "typeorm";

@Index("PK_tb_dm_nganhcaodang", ["id"], { unique: true })
@Entity("tblDmNganhHoc", { schema: "dbo" })
export class TblDmNganhHoc {
  @Column("int", { primary: true, name: "id" })
  id: number;

  @Column("nvarchar", { name: "nganhhoc_ten", length: 300 })
  nganhhocTen: string;

  @Column("varchar", { name: "idNhom", nullable: true, length: 4 })
  idNhom: string | null;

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
