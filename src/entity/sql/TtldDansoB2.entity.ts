import { Column, Entity, Index } from "typeorm";

@Index("PK_ttldDansoB2", ["nam", "matinh"], { unique: true })
@Entity("ttldDansoB2", { schema: "dbo" })
export class TtldDansoB2 {
  @Column("int", { primary: true, name: "Nam" })
  nam: number;

  @Column("varchar", { primary: true, name: "Matinh", length: 2 })
  matinh: string;

  @Column("numeric", {
    name: "Tongso",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  tongso: number | null;

  @Column("numeric", {
    name: "TongNam",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  tongNam: number | null;

  @Column("numeric", {
    name: "TongNu",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  tongNu: number | null;

  @Column("numeric", {
    name: "TyleTT",
    nullable: true,
    precision: 18,
    scale: 4,
  })
  tyleTt: number | null;

  @Column("numeric", {
    name: "TyleNT",
    nullable: true,
    precision: 18,
    scale: 4,
  })
  tyleNt: number | null;

  @Column("numeric", {
    name: "TyleLD",
    nullable: true,
    precision: 18,
    scale: 4,
  })
  tyleLd: number | null;
}
