import { Column, Entity, Index } from "typeorm";

@Index("PK_ttldDansoB8", ["nam", "matinh", "idNhomtuoi"], { unique: true })
@Entity("ttldDansoB8", { schema: "dbo" })
export class TtldDansoB8 {
  @Column("int", { primary: true, name: "Nam" })
  nam: number;

  @Column("varchar", { primary: true, name: "Matinh", length: 2 })
  matinh: string;

  @Column("int", { primary: true, name: "IdNhomtuoi" })
  idNhomtuoi: number;

  @Column("numeric", {
    name: "FxPlus5",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  fxPlus5: number | null;

  @Column("numeric", { name: "ASFRA", nullable: true, precision: 18, scale: 4 })
  asfra: number | null;

  @Column("numeric", {
    name: "SoTreEm",
    nullable: true,
    precision: 18,
    scale: 4,
  })
  soTreEm: number | null;
}
