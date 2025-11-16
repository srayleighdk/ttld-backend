import { Column, Entity, Index, OneToMany } from "typeorm";
import { TtldBaocaochitiet } from "./TtldBaocaochitiet";

@Index("PK_tmpBaocao", ["idTemp"], { unique: true })
@Entity("tmpBaocao", { schema: "dbo" })
export class TmpBaocao {
  @Column("int", { primary: true, name: "IdTemp" })
  idTemp: number;

  @Column("int", { name: "DisplayOrder" })
  displayOrder: number;

  @Column("varchar", { name: "Thutu", nullable: true, length: 50 })
  thutu: string | null;

  @Column("nvarchar", { name: "Tieumuc", nullable: true, length: 255 })
  tieumuc: string | null;

  @Column("varchar", { name: "Phanloai", nullable: true, length: 50 })
  phanloai: string | null;

  @Column("varchar", { name: "Keyword", nullable: true, length: 10 })
  keyword: string | null;

  @Column("bit", { name: "Status", nullable: true })
  status: boolean | null;

  @Column("bit", { name: "IsHeader", default: () => "(0)" })
  isHeader: boolean;

  @Column("varchar", { name: "Madonvi", nullable: true, length: 15 })
  madonvi: string | null;

  @Column("nvarchar", { name: "Bieuthuc", nullable: true })
  bieuthuc: string | null;

  @OneToMany(
    () => TtldBaocaochitiet,
    (ttldBaocaochitiet) => ttldBaocaochitiet.idTemp
  )
  ttldBaocaochitiets: TtldBaocaochitiet[];
}
