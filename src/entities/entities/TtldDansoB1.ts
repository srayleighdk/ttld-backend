import { Column, Entity, Index } from "typeorm";

@Index("PK_ttldDansoB1", ["nam", "matinh", "idNhomtuoi"], { unique: true })
@Entity("ttldDansoB1", { schema: "dbo" })
export class TtldDansoB1 {
  @Column("int", { name: "Thutu" })
  thutu: number;

  @Column("int", { primary: true, name: "Nam" })
  nam: number;

  @Column("varchar", { primary: true, name: "Matinh", length: 2 })
  matinh: string;

  @Column("int", { primary: true, name: "IdNhomtuoi" })
  idNhomtuoi: number;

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
    name: "Thanhthi",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  thanhthi: number | null;

  @Column("numeric", {
    name: "Nongthon",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  nongthon: number | null;

  @Column("numeric", {
    name: "TongLD",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  tongLd: number | null;
}
