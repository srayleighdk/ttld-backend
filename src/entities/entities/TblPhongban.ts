import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from "typeorm";
import { TblBophan } from "./TblBophan";
import { TblDmnhanvien } from "./TblDmnhanvien";
import { TblAppDonvi } from "./TblAppDonvi";

@Index("PK_tblPhongban", ["maphong"], { unique: true })
@Entity("tblPhongban", { schema: "dbo" })
export class TblPhongban {
  @Column("varchar", { primary: true, name: "maphong", length: 4 })
  maphong: string;

  @Column("nvarchar", { name: "tenphong", nullable: true, length: 255 })
  tenphong: string | null;

  @Column("nvarchar", { name: "diachi", nullable: true, length: 255 })
  diachi: string | null;

  @Column("varchar", { name: "dienthoai", nullable: true, length: 30 })
  dienthoai: string | null;

  @Column("nvarchar", { name: "email", nullable: true, length: 255 })
  email: string | null;

  @Column("nvarchar", { name: "lanhdao", nullable: true, length: 255 })
  lanhdao: string | null;

  @Column("int", { name: "DisplayOrder", default: () => "(0)" })
  displayOrder: number;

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

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;

  @Column("uniqueidentifier", { name: "IdVetinh", nullable: true })
  idVetinh: string | null;

  @Column("bit", { name: "IsCaptren", default: () => "(0)" })
  isCaptren: boolean;

  @OneToMany(() => TblBophan, (tblBophan) => tblBophan.maphong2)
  tblBophans: TblBophan[];

  @OneToMany(() => TblDmnhanvien, (tblDmnhanvien) => tblDmnhanvien.maphong)
  tblDmnhanviens: TblDmnhanvien[];

  @ManyToOne(() => TblAppDonvi, (tblAppDonvi) => tblAppDonvi.tblPhongbans, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "Madonvi", referencedColumnName: "madonvi" }])
  madonvi: TblAppDonvi;
}
