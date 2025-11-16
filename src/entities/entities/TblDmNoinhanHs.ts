import { Column, Entity, Index } from "typeorm";

@Index("PK_tblDmNoinhanHS", ["idNopHs"], { unique: true })
@Entity("tblDmNoinhanHS", { schema: "dbo" })
export class TblDmNoinhanHs {
  @Column("int", { primary: true, name: "IdNopHS" })
  idNopHs: number;

  @Column("nvarchar", { name: "NoiNopHS", length: 255 })
  noiNopHs: string;

  @Column("bit", { name: "Status" })
  status: boolean;
}
