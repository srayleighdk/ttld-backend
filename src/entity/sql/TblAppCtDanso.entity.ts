import { Column, Entity, Index } from "typeorm";

@Index("PK_tblAppCTDanso_1", ["nam", "maTinh", "maHuyen"], { unique: true })
@Entity("tblAppCTDanso", { schema: "dbo" })
export class TblAppCtDanso {
  @Column("int", { primary: true, name: "Nam" })
  nam: number;

  @Column("varchar", { primary: true, name: "MaTinh", length: 2 })
  maTinh: string;

  @Column("varchar", { primary: true, name: "MaHuyen", length: 5 })
  maHuyen: string;

  @Column("numeric", {
    name: "Tongdanso",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  tongdanso: number | null;

  @Column("numeric", {
    name: "DansoNam",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  dansoNam: number | null;

  @Column("numeric", {
    name: "DansoNu",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  dansoNu: number | null;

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
    name: "DansoLD",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  dansoLd: number | null;

  @Column("numeric", {
    name: "DansoTGLD",
    nullable: true,
    precision: 18,
    scale: 2,
  })
  dansoTgld: number | null;
}
