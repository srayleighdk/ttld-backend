import { Column, Entity, Index } from "typeorm";

@Index("PK_tblDmKybaocao", ["idky"], { unique: true })
@Entity("tblDmKybaocao", { schema: "dbo" })
export class TblDmKybaocao {
  @Column("int", { primary: true, name: "Idky" })
  idky: number;

  @Column("nvarchar", { name: "Tenky", length: 50 })
  tenky: string;

  @Column("bit", { name: "Status" })
  status: boolean;
}
