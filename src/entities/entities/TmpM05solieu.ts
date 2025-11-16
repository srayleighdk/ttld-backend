import { Column, Entity, Index } from "typeorm";

@Index("PK_tmpM05solieu", ["displayOrder"], { unique: true })
@Entity("tmpM05solieu", { schema: "dbo" })
export class TmpM05solieu {
  @Column("int", { primary: true, name: "DisplayOrder" })
  displayOrder: number;

  @Column("varchar", { name: "Thutu", nullable: true, length: 10 })
  thutu: string | null;

  @Column("nvarchar", { name: "Chitieu", nullable: true, length: 255 })
  chitieu: string | null;

  @Column("nvarchar", { name: "Donvi", nullable: true, length: 50 })
  donvi: string | null;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;

  @Column("bit", { name: "Header", default: () => "(0)" })
  header: boolean;
}
