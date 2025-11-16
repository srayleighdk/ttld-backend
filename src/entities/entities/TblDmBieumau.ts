import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from "typeorm";
import { TblDmLoaibaocao } from "./TblDmLoaibaocao";
import { TblDmBieumauHelp } from "./TblDmBieumauHelp";

@Index("PK_tblDmBieumau", ["id"], { unique: true })
@Entity("tblDmBieumau", { schema: "dbo" })
export class TblDmBieumau {
  @Column("int", { primary: true, name: "Id" })
  id: number;

  @Column("nvarchar", { name: "Sohieu", nullable: true, length: 50 })
  sohieu: string | null;

  @Column("nvarchar", { name: "Tenbaocao", nullable: true, length: 255 })
  tenbaocao: string | null;

  @Column("datetime", { name: "Ngaybh" })
  ngaybh: Date;

  @Column("datetime", { name: "NgayHL" })
  ngayHl: Date;

  @Column("nvarchar", { name: "FilePath", nullable: true, length: 255 })
  filePath: string | null;

  @Column("bit", { name: "Public", default: () => "(0)" })
  public: boolean;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;

  @ManyToOne(
    () => TblDmLoaibaocao,
    (tblDmLoaibaocao) => tblDmLoaibaocao.tblDmBieumaus,
    { onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "Maso", referencedColumnName: "maso" }])
  maso: TblDmLoaibaocao;

  @OneToMany(
    () => TblDmBieumauHelp,
    (tblDmBieumauHelp) => tblDmBieumauHelp.idbieumau
  )
  tblDmBieumauHelps: TblDmBieumauHelp[];
}
