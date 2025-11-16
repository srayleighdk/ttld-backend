import {
  Column,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { TblM02Nd145Ct } from "./TblM02Nd145Ct";

@Index("PK_tblM02ND145", ["idbaocao"], { unique: true })
@Entity("tblM02ND145", { schema: "dbo" })
export class TblM02Nd145 {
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

  @Column("varchar", { name: "IdDonvi", length: 15 })
  idDonvi: string;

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

  @OneToMany(() => TblM02Nd145Ct, (tblM02Nd145Ct) => tblM02Nd145Ct.idbaocao2)
  tblM02Nd145Cts: TblM02Nd145Ct[];
}
