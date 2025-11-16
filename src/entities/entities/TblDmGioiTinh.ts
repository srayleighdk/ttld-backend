import { Column, Entity, Index, OneToMany } from "typeorm";
import { TblDKyDtn } from "./TblDKyDtn";
import { TblDKyXkld } from "./TblDKyXkld";

@Index("PK_tblDmGioiTinh", ["idGioiTinh"], { unique: true })
@Entity("tblDmGioiTinh", { schema: "dbo" })
export class TblDmGioiTinh {
  @Column("int", { primary: true, name: "IdGioiTinh" })
  idGioiTinh: number;

  @Column("nvarchar", { name: "TenGioiTinh", nullable: true, length: 20 })
  tenGioiTinh: string | null;

  @OneToMany(() => TblDKyDtn, (tblDKyDtn) => tblDKyDtn.dkdtnGioitinh)
  tblDKyDtns: TblDKyDtn[];

  @OneToMany(() => TblDKyXkld, (tblDKyXkld) => tblDKyXkld.dkxkldGioitinh)
  tblDKyXklds: TblDKyXkld[];
}
