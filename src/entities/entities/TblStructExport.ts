import { Column, Entity, Index } from "typeorm";

@Index("PK_tblStructExport", ["id"], { unique: true })
@Entity("tblStructExport", { schema: "dbo" })
export class TblStructExport {
  @Column("int", { primary: true, name: "Id" })
  id: number;

  @Column("int", { name: "DisplayOrder" })
  displayOrder: number;

  @Column("varchar", { name: "TableName", length: 50 })
  tableName: string;

  @Column("varchar", { name: "FieldName", length: 50 })
  fieldName: string;

  @Column("nvarchar", { name: "Description", nullable: true, length: 255 })
  description: string | null;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;
}
