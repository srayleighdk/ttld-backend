import { Column, Entity, Index } from "typeorm";

@Index("PK_ttldTrienvong", ["id", "madonvi", "quy", "nam"], { unique: true })
@Entity("ttldTrienvong", { schema: "dbo" })
export class TtldTrienvong {
  @Column("int", { primary: true, name: "Id" })
  id: number;

  @Column("varchar", { primary: true, name: "Madonvi", length: 15 })
  madonvi: string;

  @Column("int", { primary: true, name: "Quy" })
  quy: number;

  @Column("int", { primary: true, name: "Nam" })
  nam: number;

  @Column("int", { name: "DisplayOrder" })
  displayOrder: number;

  @Column("varchar", { name: "Matk", length: 10 })
  matk: string;

  @Column("nvarchar", { name: "Noidung", nullable: true, length: 255 })
  noidung: string | null;

  @Column("nvarchar", { name: "Unit", nullable: true, length: 50 })
  unit: string | null;

  @Column("numeric", {
    name: "Solieu",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  solieu: number | null;

  @Column("numeric", { name: "Tang", nullable: true, precision: 18, scale: 0 })
  tang: number | null;

  @Column("numeric", { name: "Giam", nullable: true, precision: 18, scale: 0 })
  giam: number | null;

  @Column("bit", { name: "Status" })
  status: boolean;

  @Column("varchar", { name: "NamQuy", nullable: true, length: 60 })
  namQuy: string | null;
}
