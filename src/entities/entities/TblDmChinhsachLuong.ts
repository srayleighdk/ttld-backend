import { Column, Entity, Index } from "typeorm";

@Index("PK_tblDmChinhsachLuong", ["id"], { unique: true })
@Entity("tblDmChinhsachLuong", { schema: "dbo" })
export class TblDmChinhsachLuong {
  @Column("int", { primary: true, name: "Id" })
  id: number;

  @Column("nvarchar", { name: "Ten", nullable: true, length: 50 })
  ten: string | null;

  @Column("int", { name: "Vung", default: () => "(0)" })
  vung: number;

  @Column("numeric", {
    name: "SalaryMin",
    precision: 18,
    scale: 0,
    default: () => "(0)",
  })
  salaryMin: number;

  @Column("numeric", {
    name: "nld_bhxh",
    precision: 6,
    scale: 2,
    default: () => "(0)",
  })
  nldBhxh: number;

  @Column("numeric", {
    name: "nld_bhyt",
    precision: 6,
    scale: 2,
    default: () => "(0)",
  })
  nldBhyt: number;

  @Column("numeric", {
    name: "nld_bhtn",
    precision: 6,
    scale: 2,
    default: () => "(0)",
  })
  nldBhtn: number;

  @Column("numeric", {
    name: "dn_bhxh",
    precision: 6,
    scale: 2,
    default: () => "(0)",
  })
  dnBhxh: number;

  @Column("numeric", {
    name: "dn_bhyt",
    precision: 6,
    scale: 2,
    default: () => "(0)",
  })
  dnBhyt: number;

  @Column("numeric", {
    name: "dn_bhtn",
    precision: 6,
    scale: 2,
    default: () => "(0)",
  })
  dnBhtn: number;

  @Column("numeric", { name: "dn_thaisan", precision: 6, scale: 2 })
  dnThaisan: number;

  @Column("numeric", { name: "dn_tnld", precision: 6, scale: 2 })
  dnTnld: number;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;

  @Column("varchar", {
    name: "CreatedBy",
    length: 50,
    default: () => "'System'",
  })
  createdBy: string;

  @Column("datetime", { name: "CreatedDate", default: () => "getdate()" })
  createdDate: Date;

  @Column("varchar", {
    name: "ModifiredBy",
    length: 50,
    default: () => "'System'",
  })
  modifiredBy: string;

  @Column("datetime", { name: "ModifiredDate", default: () => "getdate()" })
  modifiredDate: Date;
}
