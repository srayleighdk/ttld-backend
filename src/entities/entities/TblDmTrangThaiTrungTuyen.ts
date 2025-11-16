import { Column, Entity, Index, OneToMany } from "typeorm";
import { TblDKyDtn } from "./TblDKyDtn";

@Index("PK_tblDmTrangThaiTrungTuyen", ["id"], { unique: true })
@Entity("tblDmTrangThaiTrungTuyen", { schema: "dbo" })
export class TblDmTrangThaiTrungTuyen {
  @Column("bit", { primary: true, name: "Id" })
  id: boolean;

  @Column("nvarchar", { name: "TrangThaiTrungTuyen", length: 16 })
  trangThaiTrungTuyen: string;

  @OneToMany(() => TblDKyDtn, (tblDKyDtn) => tblDKyDtn.idTrangThaiTrungTuyen)
  tblDKyDtns: TblDKyDtn[];
}
