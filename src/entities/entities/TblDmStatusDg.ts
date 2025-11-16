import { Column, Entity, Index } from "typeorm";

@Index("PK_tblDmStatusDG", ["id"], { unique: true })
@Entity("tblDmStatusDG", { schema: "dbo" })
export class TblDmStatusDg {
  @Column("int", { primary: true, name: "Id" })
  id: number;

  @Column("nvarchar", { name: "Ten", nullable: true, length: 50 })
  ten: string | null;
}
