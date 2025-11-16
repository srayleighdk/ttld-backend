import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { TblDmBieumau } from "./TblDmBieumau";

@Index("PK_tblDmBieumauHelp", ["id"], { unique: true })
@Entity("tblDmBieumauHelp", { schema: "dbo" })
export class TblDmBieumauHelp {
  @Column("int", { primary: true, name: "Id" })
  id: number;

  @Column("nvarchar", { name: "Noidung", nullable: true })
  noidung: string | null;

  @Column("nvarchar", { name: "FilePath", nullable: true, length: 255 })
  filePath: string | null;

  @Column("bit", { name: "Status" })
  status: boolean;

  @ManyToOne(
    () => TblDmBieumau,
    (tblDmBieumau) => tblDmBieumau.tblDmBieumauHelps,
    { onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "Idbieumau", referencedColumnName: "id" }])
  idbieumau: TblDmBieumau;
}
