import { Column, Entity, Index } from "typeorm";

@Index("PK_tblDmNhomTrinhdo", ["ma"], { unique: true })
@Entity("tblDmNhomTrinhdo", { schema: "dbo" })
export class TblDmNhomTrinhdo {
  @Column("int", { name: "DisplayOrder" })
  displayOrder: number;

  @Column("varchar", { primary: true, name: "ma", length: 4 })
  ma: string;

  @Column("nvarchar", { name: "ten", nullable: true, length: 50 })
  ten: string | null;

  @Column("bit", { name: "Status" })
  status: boolean;
}
