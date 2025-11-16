import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { Dmloaivb } from "./Dmloaivb";

@Index("PK_tblvanban", ["id"], { unique: true })
@Entity("tblvanban", { schema: "dbo" })
export class Tblvanban {
  @Column("bigint", { primary: true, name: "Id" })
  id: string;

  @Column("nvarchar", { name: "Ten", length: 255 })
  ten: string;

  @Column("nvarchar", { name: "Sohieu", nullable: true, length: 50 })
  sohieu: string | null;

  @Column("datetime", { name: "Ngaybh", nullable: true })
  ngaybh: Date | null;

  @Column("datetime", { name: "Ngayhl", nullable: true })
  ngayhl: Date | null;

  @Column("nvarchar", { name: "Noibanhanh", nullable: true, length: 255 })
  noibanhanh: string | null;

  @Column("nvarchar", { name: "Tomtat", nullable: true, length: 500 })
  tomtat: string | null;

  @Column("nvarchar", { name: "Noidung", nullable: true })
  noidung: string | null;

  @Column("nvarchar", { name: "Noibh", nullable: true, length: 255 })
  noibh: string | null;

  @Column("nvarchar", { name: "Noinhan", nullable: true, length: 255 })
  noinhan: string | null;

  @Column("nvarchar", { name: "noiluutru", nullable: true, length: 500 })
  noiluutru: string | null;

  @Column("nvarchar", { name: "FilePath", nullable: true, length: 500 })
  filePath: string | null;

  @Column("int", { name: "IdKieu" })
  idKieu: number;

  @Column("int", { name: "PK_Long", nullable: true })
  pkLong: number | null;

  @Column("bit", { name: "Status" })
  status: boolean;

  @ManyToOne(() => Dmloaivb, (dmloaivb) => dmloaivb.tblvanbans, {
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "Maloai", referencedColumnName: "maLoai" }])
  maloai: Dmloaivb;
}
