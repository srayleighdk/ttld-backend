import { Column, Entity, Index } from "typeorm";

@Index("PK_ttldDansoB5Dubao", ["nam", "matinh", "idNhomtuoi"], { unique: true })
@Entity("ttldDansoB5Dubao", { schema: "dbo" })
export class TtldDansoB5Dubao {
  @Column("int", { name: "Thutu" })
  thutu: number;

  @Column("int", { primary: true, name: "Nam" })
  nam: number;

  @Column("varchar", { primary: true, name: "Matinh", length: 2 })
  matinh: string;

  @Column("int", { primary: true, name: "IdNhomtuoi" })
  idNhomtuoi: number;

  @Column("numeric", {
    name: "DsNamgoc",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  dsNamgoc: number | null;

  @Column("numeric", {
    name: "XsSong",
    nullable: true,
    precision: 18,
    scale: 4,
  })
  xsSong: number | null;

  @Column("numeric", {
    name: "DsChung",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  dsChung: number | null;

  @Column("numeric", { name: "DsNam", nullable: true, precision: 18, scale: 0 })
  dsNam: number | null;

  @Column("numeric", { name: "DsNu", nullable: true, precision: 18, scale: 0 })
  dsNu: number | null;
}
