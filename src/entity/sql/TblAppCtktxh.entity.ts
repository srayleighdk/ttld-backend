import { Column, Entity, Index } from "typeorm";

@Index("PK_tblAppCTKTXH", ["matinh", "nam", "idNhom", "idChitieu"], {
  unique: true,
})
@Entity("tblAppCTKTXH", { schema: "dbo" })
export class TblAppCtktxh {
  @Column("varchar", { primary: true, name: "Matinh", length: 2 })
  matinh: string;

  @Column("int", { primary: true, name: "Nam" })
  nam: number;

  @Column("int", { primary: true, name: "IdNhom" })
  idNhom: number;

  @Column("int", { primary: true, name: "IdChitieu" })
  idChitieu: number;

  @Column("nvarchar", { name: "Chitieu", nullable: true, length: 255 })
  chitieu: string | null;

  @Column("nvarchar", { name: "Donvi", nullable: true, length: 50 })
  donvi: string | null;

  @Column("numeric", {
    name: "Tongso",
    nullable: true,
    precision: 18,
    scale: 2,
  })
  tongso: number | null;

  @Column("numeric", {
    name: "Gtdaunam",
    nullable: true,
    precision: 18,
    scale: 2,
  })
  gtdaunam: number | null;

  @Column("numeric", {
    name: "Gtcuoinam",
    nullable: true,
    precision: 18,
    scale: 2,
  })
  gtcuoinam: number | null;

  @Column("numeric", {
    name: "TyleGDP",
    nullable: true,
    precision: 18,
    scale: 4,
  })
  tyleGdp: number | null;

  @Column("numeric", {
    name: "Tyledaunam",
    nullable: true,
    precision: 18,
    scale: 4,
  })
  tyledaunam: number | null;

  @Column("numeric", {
    name: "Tylecuoinam",
    nullable: true,
    precision: 18,
    scale: 4,
  })
  tylecuoinam: number | null;

  @Column("bit", { name: "Status" })
  status: boolean;
}
