import { Column, Entity, Index } from "typeorm";

@Index("PK_tblDmNhomBaocao", ["idbaocao"], { unique: true })
@Entity("tblDmNhomBaocao", { schema: "dbo" })
export class TblDmNhomBaocao {
  @Column("int", { primary: true, name: "Idbaocao" })
  idbaocao: number;

  @Column("varchar", { name: "Ma", nullable: true, length: 5 })
  ma: string | null;

  @Column("nvarchar", { name: "Ten", length: 255 })
  ten: string;

  @Column("int", { name: "DisplayOrder", default: () => "(0)" })
  displayOrder: number;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;
}
