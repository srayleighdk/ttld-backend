import { Column, Entity, Index } from "typeorm";

@Index("PK_tblStructDict", ["idGroup"], { unique: true })
@Entity("tblStructDict", { schema: "dbo" })
export class TblStructDict {
  @Column("int", { primary: true, name: "IdGroup" })
  idGroup: number;

  @Column("varchar", { name: "KeyName", length: 20 })
  keyName: string;

  @Column("varchar", { name: "TableName", length: 50 })
  tableName: string;

  @Column("nvarchar", { name: "Description", nullable: true, length: 255 })
  description: string | null;

  @Column("bit", { name: "CT", nullable: true, default: () => "(1)" })
  ct: boolean | null;

  @Column("bit", { name: "SL", nullable: true, default: () => "(0)" })
  sl: boolean | null;

  @Column("bit", { name: "CH", nullable: true, default: () => "(0)" })
  ch: boolean | null;

  @Column("int", { name: "DisplayOrder", default: () => "(0)" })
  displayOrder: number;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;
}
