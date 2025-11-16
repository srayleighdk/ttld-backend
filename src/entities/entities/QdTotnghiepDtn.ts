import { Column, Entity, Index } from "typeorm";

@Index("PK_QDTotnghiepDTN", ["idDangky"], { unique: true })
@Entity("QDTotnghiepDTN", { schema: "dbo" })
export class QdTotnghiepDtn {
  @Column("bigint", { primary: true, name: "idDangky" })
  idDangky: string;

  @Column("nvarchar", { name: "SoQD", length: 50 })
  soQd: string;

  @Column("nvarchar", { name: "TenQD", length: 255 })
  tenQd: string;

  @Column("datetime", { name: "Ngay" })
  ngay: Date;

  @Column("uniqueidentifier", { name: "IdKhoahoc" })
  idKhoahoc: string;

  @Column("int", { name: "IdNghedaotao" })
  idNghedaotao: number;

  @Column("int", { name: "IdNoidaotao" })
  idNoidaotao: number;

  @Column("nvarchar", { name: "Nguoiky", length: 50 })
  nguoiky: string;

  @Column("datetime", { name: "Ngayky" })
  ngayky: Date;

  @Column("bit", { name: "Status" })
  status: boolean;

  @Column("bit", { name: "Dacapbang", nullable: true })
  dacapbang: boolean | null;

  @Column("datetime", { name: "Ngaycap" })
  ngaycap: Date;

  @Column("nvarchar", { name: "Nguoinhan", length: 50 })
  nguoinhan: string;
}
