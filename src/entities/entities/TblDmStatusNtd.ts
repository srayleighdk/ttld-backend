import { Column, Entity, Index } from "typeorm";

@Index("PK_tblDmStatusNTD", ["idStatus"], { unique: true })
@Entity("tblDmStatusNTD", { schema: "dbo" })
export class TblDmStatusNtd {
  @Column("int", { primary: true, name: "IdStatus" })
  idStatus: number;

  @Column("nvarchar", { name: "StatusName", length: 50 })
  statusName: string;
}
