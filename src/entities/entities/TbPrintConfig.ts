import { Column, Entity, Index } from "typeorm";

@Index("PK_tbPrintConfig", ["id"], { unique: true })
@Entity("tbPrintConfig", { schema: "dbo" })
export class TbPrintConfig {
  @Column("int", { primary: true, name: "Id" })
  id: number;

  @Column("varchar", { name: "TableName", nullable: true, length: 20 })
  tableName: string | null;

  @Column("varchar", { name: "ColName", nullable: true, length: 30 })
  colName: string | null;

  @Column("nvarchar", { name: "ColCaption", nullable: true, length: 50 })
  colCaption: string | null;

  @Column("bit", { name: "Status", nullable: true })
  status: boolean | null;

  @Column("bit", { name: "IsPrint", nullable: true })
  isPrint: boolean | null;
}
