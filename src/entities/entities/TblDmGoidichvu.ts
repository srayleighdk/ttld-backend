import { Column, Entity, Index, OneToMany } from "typeorm";
import { TblDKyGoi } from "./TblDKyGoi";

@Index("PK_tblDmGoidichvu", ["idGoi"], { unique: true })
@Entity("tblDmGoidichvu", { schema: "dbo" })
export class TblDmGoidichvu {
  @Column("int", { primary: true, name: "IdGoi" })
  idGoi: number;

  @Column("nvarchar", { name: "Tengoi", nullable: true, length: 50 })
  tengoi: string | null;

  @Column("int", { name: "Songaydung", nullable: true })
  songaydung: number | null;

  @Column("int", { name: "SoDiemGold", nullable: true })
  soDiemGold: number | null;

  @Column("bit", { name: "Status" })
  status: boolean;

  @Column("numeric", {
    name: "Chiphi",
    precision: 18,
    scale: 0,
    default: () => "(0)",
  })
  chiphi: number;

  @OneToMany(() => TblDKyGoi, (tblDKyGoi) => tblDKyGoi.idGoi)
  tblDKyGois: TblDKyGoi[];
}
