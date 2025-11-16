import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { TblTuyenDungN70Change } from "./TblTuyenDungN70Change";
import { TblNhaTuyenDung } from "./TblNhaTuyenDung";
import { TblTuyenDungXkld } from "./TblTuyenDungXkld";

@Index("PK_tblTuyendungN70DK", ["idTuyenDung"], { unique: true })
@Entity("tblTuyendungN70DK", { schema: "dbo" })
export class TblTuyendungN70Dk {
  @PrimaryGeneratedColumn({ type: "bigint", name: "IdTuyenDung" })
  idTuyenDung: string;

  @Column("nvarchar", { name: "SoCV", nullable: true, length: 50 })
  soCv: string | null;

  @Column("nvarchar", { name: "Tieude", nullable: true, length: 500 })
  tieude: string | null;

  @Column("nvarchar", { name: "Noinhan", nullable: true, length: 500 })
  noinhan: string | null;

  @Column("int", { name: "Tongso", default: () => "(0)" })
  tongso: number;

  @Column("int", { name: "SoluongNN", default: () => "(0)" })
  soluongNn: number;

  @Column("nvarchar", { name: "Nguoilienhe", nullable: true, length: 50 })
  nguoilienhe: string | null;

  @Column("varchar", { name: "Dienthoai", nullable: true, length: 30 })
  dienthoai: string | null;

  @Column("nvarchar", { name: "Email", nullable: true, length: 255 })
  email: string | null;

  @Column("nvarchar", { name: "Ghichu", nullable: true, length: 255 })
  ghichu: string | null;

  @Column("int", { name: "DisplayOrder", default: () => "(0)" })
  displayOrder: number;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;

  @Column("bit", { name: "Duyet", default: () => "(0)" })
  duyet: boolean;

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

  @Column("nvarchar", { name: "Sovanban", nullable: true, length: 50 })
  sovanban: string | null;

  @Column("datetime", { name: "ngayvanban", default: () => "getdate()" })
  ngayvanban: Date;

  @Column("datetime", { name: "ngayhenkq", default: () => "getdate()" })
  ngayhenkq: Date;

  @Column("bit", { name: "IsTraKetqua", default: () => "(0)" })
  isTraKetqua: boolean;

  @Column("nvarchar", { name: "filePath", nullable: true, length: 255 })
  filePath: string | null;

  @Column("bit", { name: "IsThuphi", default: () => "(0)" })
  isThuphi: boolean;

  @OneToMany(
    () => TblTuyenDungN70Change,
    (tblTuyenDungN70Change) => tblTuyenDungN70Change.idTuyenDung2
  )
  tblTuyenDungN70Changes: TblTuyenDungN70Change[];

  @ManyToOne(
    () => TblNhaTuyenDung,
    (tblNhaTuyenDung) => tblNhaTuyenDung.tblTuyendungN70Dks,
    { onDelete: "CASCADE", onUpdate: "CASCADE" }
  )
  @JoinColumn([
    { name: "IdDoanhNghiep", referencedColumnName: "idDoanhNghiep" },
  ])
  idDoanhNghiep: TblNhaTuyenDung;

  @OneToMany(
    () => TblTuyenDungXkld,
    (tblTuyenDungXkld) => tblTuyenDungXkld.idTuyenDung2
  )
  tblTuyenDungXklds: TblTuyenDungXkld[];
}
