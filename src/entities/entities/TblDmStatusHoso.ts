import { Column, Entity, Index } from "typeorm";

@Index("PK_tblDmStatusHoso", ["id"], { unique: true })
@Entity("tblDmStatusHoso", { schema: "dbo" })
export class TblDmStatusHoso {
  @Column("int", { primary: true, name: "Id" })
  id: number;

  @Column("nvarchar", { name: "Ten", nullable: true, length: 50 })
  ten: string | null;
}
