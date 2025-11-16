import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { TblStructTable } from "./TblStructTable";

@Index("PK_tblStructColumn", ["id"], { unique: true })
@Entity("tblStructColumn", { schema: "dbo" })
export class TblStructColumn {
  @Column("int", { primary: true, name: "Id" })
  id: number;

  @Column("varchar", { name: "FieldName", length: 50 })
  fieldName: string;

  @Column("nvarchar", { name: "Description", nullable: true, length: 255 })
  description: string | null;

  @Column("int", { name: "DisplayOrder", default: () => "(0)" })
  displayOrder: number;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;

  @Column("bit", { name: "export", default: () => "(0)" })
  export: boolean;

  @Column("bit", { name: "IsDefault", default: () => "(0)" })
  isDefault: boolean;

  @ManyToOne(
    () => TblStructTable,
    (tblStructTable) => tblStructTable.tblStructColumns,
    { onDelete: "CASCADE", onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "TableName", referencedColumnName: "tableName" }])
  tableName: TblStructTable;
}
