import { Column, Entity, Index } from "typeorm";

@Index("PK_tblDmNhomNgheDaotao", ["ma"], { unique: true })
@Entity("tblDmNhomNgheDaotao", { schema: "dbo" })
export class TblDmNhomNgheDaotao {
  @Column("int", { name: "DisplayOrder", nullable: true })
  displayOrder: number | null;

  @Column("varchar", { primary: true, name: "ma", length: 4 })
  ma: string;

  @Column("nvarchar", { name: "ten", nullable: true, length: 255 })
  ten: string | null;

  @Column("bit", { name: "Status" })
  status: boolean;
}
