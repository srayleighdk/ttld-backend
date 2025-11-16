import { Column, Entity, Index } from "typeorm";

@Index("PK_ttldBantinData", ["id"], { unique: true })
@Entity("ttldBantinData", { schema: "dbo" })
export class TtldBantinData {
  @Column("bigint", { primary: true, name: "Id" })
  id: string;

  @Column("int", { name: "IdGroup" })
  idGroup: number;

  @Column("int", { name: "IdCode" })
  idCode: number;

  @Column("varchar", { name: "Matk", nullable: true, length: 10 })
  matk: string | null;

  @Column("int", { name: "Nam" })
  nam: number;

  @Column("int", { name: "Quy" })
  quy: number;

  @Column("nvarchar", { name: "Noidung", nullable: true, length: 255 })
  noidung: string | null;

  @Column("nvarchar", { name: "Donvitinh", nullable: true, length: 30 })
  donvitinh: string | null;

  @Column("numeric", {
    name: "soluong",
    nullable: true,
    precision: 18,
    scale: 2,
  })
  soluong: number | null;

  @Column("int", { name: "DisplayOrder" })
  displayOrder: number;

  @Column("bit", { name: "isPhantram", default: () => "(1)" })
  isPhantram: boolean;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;

  @Column("varchar", { name: "Madonvi", length: 15 })
  madonvi: string;

  @Column("varchar", { name: "NamQuy", nullable: true, length: 60 })
  namQuy: string | null;
}
