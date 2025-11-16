import { Column, Entity, Index } from "typeorm";

@Index("PK_tblDmNganhThongke", ["matk"], { unique: true })
@Entity("tblDmNganhThongke", { schema: "dbo" })
export class TblDmNganhThongke {
  @Column("varchar", { name: "Manhom", length: 4 })
  manhom: string;

  @Column("int", { primary: true, name: "Matk", default: () => "(-1)" })
  matk: number;

  @Column("nvarchar", { name: "TenTK", nullable: true, length: 200 })
  tenTk: string | null;

  @Column("int", { name: "DisplayOrder", default: () => "(1)" })
  displayOrder: number;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;
}
