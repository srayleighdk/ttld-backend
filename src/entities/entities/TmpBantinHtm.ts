import { Column, Entity, Index } from "typeorm";

@Index("PK_tmpBantinHTM", ["idCode"], { unique: true })
@Entity("tmpBantinHTM", { schema: "dbo" })
export class TmpBantinHtm {
  @Column("int", { primary: true, name: "IdCode" })
  idCode: number;

  @Column("int", { name: "IdParent", nullable: true })
  idParent: number | null;

  @Column("int", { name: "GroupLevel" })
  groupLevel: number;

  @Column("varchar", { name: "Matk", nullable: true, length: 10 })
  matk: string | null;

  @Column("nvarchar", { name: "ItemName", nullable: true, length: 255 })
  itemName: string | null;

  @Column("nvarchar", { name: "Unit", nullable: true, length: 50 })
  unit: string | null;

  @Column("bit", { name: "Show" })
  show: boolean;

  @Column("bit", { name: "isHeader" })
  isHeader: boolean;

  @Column("int", { name: "DisplayOrder" })
  displayOrder: number;

  @Column("nvarchar", { name: "imgPath", nullable: true, length: 255 })
  imgPath: string | null;
}
