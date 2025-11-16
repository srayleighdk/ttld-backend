import { Column, Entity, Index } from "typeorm";

@Index("PK_tmpM02T01Detail", ["idNgheCap2"], { unique: true })
@Entity("tmpM02T01Detail", { schema: "dbo" })
export class TmpM02T01Detail {
  @Column("int", { name: "DisplayOrder", nullable: true })
  displayOrder: number | null;

  @Column("int", { name: "Idbaocao", nullable: true })
  idbaocao: number | null;

  @Column("varchar", { primary: true, name: "IdNgheCap2", length: 2 })
  idNgheCap2: string;

  @Column("nvarchar", { name: "TenNghe", nullable: true, length: 255 })
  tenNghe: string | null;
}
