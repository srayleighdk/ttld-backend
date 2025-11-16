import { Column, Entity, Index, OneToMany } from "typeorm";
import { TblDmBieumau } from "./TblDmBieumau";
import { TblDmMaubaocao } from "./TblDmMaubaocao";

@Index("PK_tblDmLoaibaocao", ["maso"], { unique: true })
@Entity("tblDmLoaibaocao", { schema: "dbo" })
export class TblDmLoaibaocao {
  @Column("int", { name: "Id", nullable: true })
  id: number | null;

  @Column("varchar", { primary: true, name: "Maso", length: 10 })
  maso: string;

  @Column("nvarchar", { name: "Tenso", nullable: true, length: 50 })
  tenso: string | null;

  @Column("bit", { name: "Show", nullable: true })
  show: boolean | null;

  @Column("int", { name: "Position", default: () => "(0)" })
  position: number;

  @OneToMany(() => TblDmBieumau, (tblDmBieumau) => tblDmBieumau.maso)
  tblDmBieumaus: TblDmBieumau[];

  @OneToMany(() => TblDmMaubaocao, (tblDmMaubaocao) => tblDmMaubaocao.maso)
  tblDmMaubaocaos: TblDmMaubaocao[];
}
