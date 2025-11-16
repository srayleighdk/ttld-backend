import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { TtldBantinHtm } from "./TtldBantinHtm";

@Index("PK_ttldBantinHTMchitiet", ["idCode", "idbantin"], { unique: true })
@Entity("ttldBantinHTMchitiet", { schema: "dbo" })
export class TtldBantinHtMchitiet {
  @Column("int", { primary: true, name: "IdCode" })
  idCode: number;

  @Column("bigint", { primary: true, name: "Idbantin" })
  idbantin: string;

  @Column("int", { name: "IdParent", nullable: true })
  idParent: number | null;

  @Column("int", { name: "GroupLevel" })
  groupLevel: number;

  @Column("varchar", { name: "Matk", nullable: true, length: 10 })
  matk: string | null;

  @Column("nvarchar", { name: "ItemName", nullable: true, length: 255 })
  itemName: string | null;

  @Column("nvarchar", { name: "Unit", nullable: true, length: 50 })
  unit: string | null;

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

  @Column("bit", { name: "isHeader", default: () => "(0)" })
  isHeader: boolean;

  @Column("nvarchar", { name: "ImgLink", nullable: true, length: 255 })
  imgLink: string | null;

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

  @ManyToOne(
    () => TtldBantinHtm,
    (ttldBantinHtm) => ttldBantinHtm.ttldBantinHtMchitiets,
    { onDelete: "CASCADE", onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "Idbantin", referencedColumnName: "idbantin" }])
  idbantin2: TtldBantinHtm;
}
