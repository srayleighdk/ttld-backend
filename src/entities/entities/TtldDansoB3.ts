import { Column, Entity, Index } from "typeorm";

@Index("PK_ttldDansoB3", ["nam", "matinh", "idNhomtuoi"], { unique: true })
@Entity("ttldDansoB3", { schema: "dbo" })
export class TtldDansoB3 {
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
}
