import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { TblHoSoUngVien } from "./TblHoSoUngVien";

@Index("PK_tblPhongVanUngvien", ["id"], { unique: true })
@Entity("tblPhongVanUngvien", { schema: "dbo" })
export class TblPhongVanUngvien {
  @PrimaryGeneratedColumn({ type: "bigint", name: "Id" })
  id: string;

  @Column("bigint", { name: "IdDoanhnghiep" })
  idDoanhnghiep: string;

  @Column("datetime", { name: "NgayPV", default: () => "getdate()" })
  ngayPv: Date;

  @Column("varchar", { name: "GioPV", length: 8 })
  gioPv: string;

  @Column("int", { name: "ThoigianPV", default: () => "(30)" })
  thoigianPv: number;

  @Column("nvarchar", { name: "DiachiNguoiPV", nullable: true, length: 255 })
  diachiNguoiPv: string | null;

  @Column("nvarchar", { name: "TenNguoiPV", nullable: true, length: 255 })
  tenNguoiPv: string | null;

  @Column("nvarchar", { name: "EmailNguoiPV", nullable: true, length: 255 })
  emailNguoiPv: string | null;

  @Column("varchar", { name: "DienthoaiNguoiPV", nullable: true, length: 50 })
  dienthoaiNguoiPv: string | null;

  @Column("nvarchar", { name: "Noidung", nullable: true })
  noidung: string | null;

  @Column("bit", { name: "isDuyet", default: () => "(0)" })
  isDuyet: boolean;

  @Column("bit", { name: "isOnline", default: () => "(0)" })
  isOnline: boolean;

  @Column("nvarchar", { name: "LinkOnline", nullable: true, length: 255 })
  linkOnline: string | null;

  @Column("int", { name: "IdKetqua", default: () => "(0)" })
  idKetqua: number;

  @Column("datetime", { name: "CreatedDate", default: () => "getdate()" })
  createdDate: Date;

  @Column("varchar", {
    name: "CreatedBy",
    nullable: true,
    length: 50,
    default: () => "'system'",
  })
  createdBy: string | null;

  @Column("datetime", { name: "ModifiredDate", default: () => "getdate()" })
  modifiredDate: Date;

  @Column("varchar", {
    name: "ModifiredBy",
    nullable: true,
    length: 50,
    default: () => "'system'",
  })
  modifiredBy: string | null;

  @ManyToOne(
    () => TblHoSoUngVien,
    (tblHoSoUngVien) => tblHoSoUngVien.tblPhongVanUngviens,
    { onDelete: "CASCADE", onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "IdUngvien", referencedColumnName: "id" }])
  idUngvien: TblHoSoUngVien;
}
