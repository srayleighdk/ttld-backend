import { Column, Entity, Index } from "typeorm";

@Index("PK_tblDmLedTivi", ["id"], { unique: true })
@Entity("tblDmLedTivi", { schema: "dbo" })
export class TblDmLedTivi {
  @Column("int", { primary: true, name: "Id" })
  id: number;

  @Column("nvarchar", { name: "Ten", nullable: true, length: 50 })
  ten: string | null;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;

  @Column("bit", { name: "Show", default: () => "(0)" })
  show: boolean;
}
