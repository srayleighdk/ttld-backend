import { Column, Entity, Index, OneToMany } from "typeorm";
import { TblStructColumn } from "./TblStructColumn";

@Index("PK_tblStructTable", ["tableName"], { unique: true })
@Entity("tblStructTable", { schema: "dbo" })
export class TblStructTable {
  @Column("int", { name: "IdOrder" })
  idOrder: number;

  @Column("varchar", { name: "DataName", nullable: true, length: 50 })
  dataName: string | null;

  @Column("varchar", { primary: true, name: "TableName", length: 50 })
  tableName: string;

  @Column("nvarchar", { name: "DescriptionName", nullable: true, length: 255 })
  descriptionName: string | null;

  @Column("varchar", { name: "KeyOrder", nullable: true, length: 50 })
  keyOrder: string | null;

  @Column("varchar", { name: "FieldName", nullable: true, length: 50 })
  fieldName: string | null;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;

  @OneToMany(
    () => TblStructColumn,
    (tblStructColumn) => tblStructColumn.tableName
  )
  tblStructColumns: TblStructColumn[];
}
