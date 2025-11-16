import { Column, Entity, Index } from "typeorm";

@Index("PK_tmpBantincvl", ["idcode"], { unique: true })
@Entity("tmpBantinCVL", { schema: "dbo" })
export class TmpBantinCvl {
  @Column("int", { primary: true, name: "Idcode" })
  idcode: number;

  @Column("int", { name: "IdGroup" })
  idGroup: number;

  @Column("varchar", { name: "Matk", nullable: true, length: 10 })
  matk: string | null;

  @Column("nvarchar", { name: "Noidung", nullable: true, length: 255 })
  noidung: string | null;

  @Column("nvarchar", { name: "Donvi", nullable: true, length: 50 })
  donvi: string | null;

  @Column("bit", { name: "IsHeader", nullable: true })
  isHeader: boolean | null;

  @Column("nvarchar", { name: "Ghichu", nullable: true, length: 255 })
  ghichu: string | null;
}
