import { Column, Entity, Index, OneToMany } from "typeorm";
import { TblDmPhieuthu } from "./TblDmPhieuthu";

@Index("PK_tblDmchungtu", ["idChungtu"], { unique: true })
@Entity("tblDmchungtu", { schema: "dbo" })
export class TblDmchungtu {
  @Column("int", { primary: true, name: "IdChungtu" })
  idChungtu: number;

  @Column("nvarchar", { name: "TenChungtu", nullable: true, length: 255 })
  tenChungtu: string | null;

  @Column("varchar", { name: "IdGroup", length: 1 })
  idGroup: string;

  @Column("bit", { name: "Status" })
  status: boolean;

  @OneToMany(() => TblDmPhieuthu, (tblDmPhieuthu) => tblDmPhieuthu.idChungtu)
  tblDmPhieuthus: TblDmPhieuthu[];
}
