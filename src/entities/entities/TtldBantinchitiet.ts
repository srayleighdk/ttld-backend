import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { TtldBantin } from "./TtldBantin";

@Index("PK_ttldBantinchitiet", ["idCode", "idBantin"], { unique: true })
@Entity("ttldBantinchitiet", { schema: "dbo" })
export class TtldBantinchitiet {
  @Column("int", { primary: true, name: "IdCode" })
  idCode: number;

  @Column("bigint", { primary: true, name: "IdBantin" })
  idBantin: string;

  @Column("int", { name: "IdGroup", nullable: true })
  idGroup: number | null;

  @Column("varchar", { name: "Matk", nullable: true, length: 10 })
  matk: string | null;

  @Column("nvarchar", { name: "ItemName", nullable: true, length: 255 })
  itemName: string | null;

  @Column("nvarchar", { name: "Donvi", nullable: true, length: 50 })
  donvi: string | null;

  @Column("nvarchar", { name: "Noidung", nullable: true })
  noidung: string | null;

  @Column("numeric", {
    name: "Kybaocao",
    nullable: true,
    precision: 18,
    scale: 2,
  })
  kybaocao: number | null;

  @Column("numeric", {
    name: "Kytruoc",
    nullable: true,
    precision: 18,
    scale: 2,
  })
  kytruoc: number | null;

  @Column("numeric", {
    name: "Cungky",
    nullable: true,
    precision: 18,
    scale: 2,
  })
  cungky: number | null;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;

  @Column("bit", { name: "isHeader", nullable: true })
  isHeader: boolean | null;

  @Column("datetime", { name: "CreatedDate", default: () => "getdate()" })
  createdDate: Date;

  @Column("varchar", {
    name: "CreatedBy",
    length: 50,
    default: () => "'SYSTEM'",
  })
  createdBy: string;

  @Column("datetime", { name: "ModifiredDate", default: () => "getdate()" })
  modifiredDate: Date;

  @Column("varchar", {
    name: "ModifiredBy",
    length: 50,
    default: () => "'SYSTEM'",
  })
  modifiredBy: string;

  @ManyToOne(() => TtldBantin, (ttldBantin) => ttldBantin.ttldBantinchitiets, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "IdBantin", referencedColumnName: "idBantin" }])
  idBantin2: TtldBantin;
}
