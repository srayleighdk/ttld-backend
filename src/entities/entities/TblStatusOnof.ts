import { Column, Entity, Index } from "typeorm";

@Index("PK_tblStatusONOF", ["id"], { unique: true })
@Entity("tblStatusONOF", { schema: "dbo" })
export class TblStatusOnof {
  @Column("int", { primary: true, name: "Id" })
  id: number;

  @Column("nvarchar", { name: "Name", nullable: true, length: 255 })
  name: string | null;

  @Column("bit", { name: "status", default: () => "(0)" })
  status: boolean;
}
