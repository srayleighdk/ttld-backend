import {
  Column,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { TblM01Nd145Ct } from "./TblM01Nd145Ct";

@Index("PK_Mau01ND145", ["idbaocao"], { unique: true })
@Entity("tblM01ND145", { schema: "dbo" })
export class TblM01Nd145 {
  @Column("int", { name: "IdLoaibaocao" })
  idLoaibaocao: number;

  @PrimaryGeneratedColumn({ type: "bigint", name: "Idbaocao" })
  idbaocao: string;

  @Column("nvarchar", { name: "Sobaocao", nullable: true, length: 50 })
  sobaocao: string | null;

  @Column("datetime", {
    name: "Ngay",
    nullable: true,
    default: () => "getdate()",
  })
  ngay: Date | null;

  @Column("datetime", {
    name: "NgayGui",
    nullable: true,
    default: () => "getdate()",
  })
  ngayGui: Date | null;

  @Column("nvarchar", { name: "Tenbaocao", nullable: true, length: 255 })
  tenbaocao: string | null;

  @Column("bigint", { name: "IdDoanhnghiep" })
  idDoanhnghiep: string;

  @Column("nvarchar", { name: "NoiNhan", nullable: true, length: 255 })
  noiNhan: string | null;

  @Column("int", { name: "DisplayOrder", default: () => "(0)" })
  displayOrder: number;

  @Column("datetime", { name: "CreatedDate", default: () => "getdate()" })
  createdDate: Date;

  @Column("varchar", { name: "CreatedBy", length: 50 })
  createdBy: string;

  @Column("datetime", { name: "ModifiredDate", default: () => "getdate()" })
  modifiredDate: Date;

  @Column("nvarchar", { name: "ModifiredBy", length: 50 })
  modifiredBy: string;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;

  @OneToMany(() => TblM01Nd145Ct, (tblM01Nd145Ct) => tblM01Nd145Ct.idbaocao2)
  tblM01Nd145Cts: TblM01Nd145Ct[];
}
