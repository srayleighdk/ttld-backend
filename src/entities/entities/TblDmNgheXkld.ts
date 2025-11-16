import { Column, Entity, Index } from "typeorm";

@Index("PK_tblDmNgheXKLD", ["id"], { unique: true })
@Entity("tblDmNgheXKLD", { schema: "dbo" })
export class TblDmNgheXkld {
  @Column("int", { primary: true, name: "Id" })
  id: number;

  @Column("nvarchar", { name: "Ten", nullable: true, length: 255 })
  ten: string | null;

  @Column("bit", { name: "Status", nullable: true })
  status: boolean | null;
}
