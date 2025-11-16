import { Column, Entity, Index } from "typeorm";

@Index("PK_ttldDansoDubaoLD", ["matinh", "nam"], { unique: true })
@Entity("ttldDansoDubaoLD", { schema: "dbo" })
export class TtldDansoDubaoLd {
  @Column("varchar", { primary: true, name: "Matinh", length: 2 })
  matinh: string;

  @Column("int", { primary: true, name: "Nam" })
  nam: number;

  @Column("numeric", {
    name: "TongDS",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  tongDs: number | null;

  @Column("numeric", {
    name: "TongDSLD",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  tongDsld: number | null;

  @Column("numeric", {
    name: "TongLLLD",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  tongLlld: number | null;

  @Column("numeric", {
    name: "TyleDNT",
    nullable: true,
    precision: 18,
    scale: 4,
  })
  tyleDnt: number | null;

  @Column("numeric", {
    name: "TyleDTNTGLD",
    nullable: true,
    precision: 18,
    scale: 4,
  })
  tyleDtntgld: number | null;

  @Column("numeric", {
    name: "TongcauLC",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  tongcauLc: number | null;

  @Column("numeric", {
    name: "TLCauV",
    nullable: true,
    precision: 18,
    scale: 4,
  })
  tlCauV: number | null;

  @Column("numeric", { name: "RGDP", nullable: true, precision: 18, scale: 0 })
  rgdp: number | null;

  @Column("numeric", { name: "TGDP", nullable: true, precision: 18, scale: 4 })
  tgdp: number | null;

  @Column("numeric", { name: "NSLDW", nullable: true, precision: 18, scale: 3 })
  nsldw: number | null;

  @Column("numeric", {
    name: "TocdoTLD",
    nullable: true,
    precision: 18,
    scale: 4,
  })
  tocdoTld: number | null;

  @Column("numeric", {
    name: "TongcungLD",
    nullable: true,
    precision: 38,
    scale: 6,
  })
  tongcungLd: number | null;
}
