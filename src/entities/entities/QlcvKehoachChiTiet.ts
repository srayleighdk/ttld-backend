import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { QlcvKehoach } from "./QlcvKehoach";

@Index("PK_QLCV_Kehoach_ChiTiet", ["idKehoach", "id"], { unique: true })
@Entity("QLCV_Kehoach_ChiTiet", { schema: "dbo" })
export class QlcvKehoachChiTiet {
  @Column("bigint", { primary: true, name: "IdKehoach" })
  idKehoach: string;

  @Column("int", { primary: true, name: "Id" })
  id: number;

  @Column("varchar", { name: "thutu", nullable: true, length: 10 })
  thutu: string | null;

  @Column("nvarchar", { name: "Chitieu", nullable: true, length: 255 })
  chitieu: string | null;

  @Column("nvarchar", { name: "Donvi", nullable: true, length: 50 })
  donvi: string | null;

  @Column("numeric", {
    name: "Sokehoach",
    nullable: true,
    precision: 18,
    scale: 2,
  })
  sokehoach: number | null;

  @Column("nvarchar", { name: "Nguon", nullable: true, length: 50 })
  nguon: string | null;

  @Column("nvarchar", { name: "Ghichu", nullable: true, length: 500 })
  ghichu: string | null;

  @Column("numeric", {
    name: "Sokh9thang",
    nullable: true,
    precision: 21,
    scale: 4,
  })
  sokh9thang: number | null;

  @Column("numeric", {
    name: "Sokh6thang",
    nullable: true,
    precision: 22,
    scale: 6,
  })
  sokh6thang: number | null;

  @Column("numeric", {
    name: "Sokhquy",
    nullable: true,
    precision: 22,
    scale: 6,
  })
  sokhquy: number | null;

  @Column("numeric", {
    name: "Sokhthang",
    nullable: true,
    precision: 22,
    scale: 6,
  })
  sokhthang: number | null;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;

  @Column("bit", { name: "Header", default: () => "(0)" })
  header: boolean;

  @Column("datetime", { name: "CreatedDate", default: () => "getdate()" })
  createdDate: Date;

  @Column("varchar", {
    name: "CreatedBy",
    length: 50,
    default: () => "'system'",
  })
  createdBy: string;

  @Column("datetime", { name: "ModifiredDate", default: () => "getdate()" })
  modifiredDate: Date;

  @Column("varchar", {
    name: "ModifiredBy",
    length: 50,
    default: () => "'system'",
  })
  modifiredBy: string;

  @Column("int", { name: "ctbaocao", default: () => "(0)" })
  ctbaocao: number;

  @ManyToOne(
    () => QlcvKehoach,
    (qlcvKehoach) => qlcvKehoach.qlcvKehoachChiTiets,
    { onDelete: "CASCADE", onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "IdKehoach", referencedColumnName: "idKehoach" }])
  idKehoach2: QlcvKehoach;
}
