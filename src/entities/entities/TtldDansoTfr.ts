import { Column, Entity, Index } from "typeorm";

@Index("PK_ttldDansoTFR", ["thutu", "matinh"], { unique: true })
@Entity("ttldDansoTFR", { schema: "dbo" })
export class TtldDansoTfr {
  @Column("int", { primary: true, name: "Thutu" })
  thutu: number;

  @Column("varchar", { primary: true, name: "Matinh", length: 2 })
  matinh: string;

  @Column("int", { name: "TuNam" })
  tuNam: number;

  @Column("int", { name: "DenNam" })
  denNam: number;

  @Column("numeric", { name: "TFR", nullable: true, precision: 18, scale: 4 })
  tfr: number | null;

  @Column("int", { name: "Mohinh" })
  mohinh: number;
}
