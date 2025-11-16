import { Column, Entity, Index } from "typeorm";

@Index("PK_ttldDansoB10", ["nam", "matinh"], { unique: true })
@Entity("ttldDansoB10", { schema: "dbo" })
export class TtldDansoB10 {
  @Column("int", { name: "Thutu" })
  thutu: number;

  @Column("int", { primary: true, name: "Nam" })
  nam: number;

  @Column("varchar", { primary: true, name: "Matinh", length: 2 })
  matinh: string;

  @Column("numeric", {
    name: "Nhapcu",
    nullable: true,
    precision: 18,
    scale: 2,
  })
  nhapcu: number | null;

  @Column("numeric", {
    name: "Xuatcu",
    nullable: true,
    precision: 18,
    scale: 2,
  })
  xuatcu: number | null;

  @Column("numeric", { name: "Dicu", nullable: true, precision: 18, scale: 2 })
  dicu: number | null;
}
