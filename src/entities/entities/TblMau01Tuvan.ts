import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { TblMau01Tt11 } from "./TblMau01Tt11";

@Index("PK_tblMau01Tuvan", ["idphieu", "luottuvan"], { unique: true })
@Entity("tblMau01Tuvan", { schema: "dbo" })
export class TblMau01Tuvan {
  @Column("bigint", { primary: true, name: "Idphieu" })
  idphieu: string;

  @Column("int", { primary: true, name: "Luottuvan", default: () => "(0)" })
  luottuvan: number;

  @Column("datetime", { name: "Ngaytuvan", default: () => "getdate()" })
  ngaytuvan: Date;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;

  @ManyToOne(
    () => TblMau01Tt11,
    (tblMau01Tt11) => tblMau01Tt11.tblMau01Tuvans,
    { onDelete: "CASCADE", onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "Idphieu", referencedColumnName: "idphieu" }])
  idphieu2: TblMau01Tt11;
}
