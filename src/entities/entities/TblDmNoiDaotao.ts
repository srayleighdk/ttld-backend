import { Column, Entity, Index, OneToMany, OneToOne } from "typeorm";
import { BhtnKhoadaotao } from "./BhtnKhoadaotao";
import { TblDKyDtn } from "./TblDKyDtn";
import { TblDKyHocnghe } from "./TblDKyHocnghe";

@Index("PK_tblDmNoiDaotao", ["id"], { unique: true })
@Entity("tblDmNoiDaotao", { schema: "dbo" })
export class TblDmNoiDaotao {
  @Column("int", { primary: true, name: "Id" })
  id: number;

  @Column("varchar", { name: "Code", nullable: true, length: 15 })
  code: string | null;

  @Column("nvarchar", { name: "Tencoso", length: 255 })
  tencoso: string;

  @Column("nvarchar", { name: "Diachi", nullable: true, length: 255 })
  diachi: string | null;

  @Column("int", { name: "DisplayOrder", default: () => "(1)" })
  displayOrder: number;

  @Column("datetime", { name: "CreatedDate", default: () => "getdate()" })
  createdDate: Date;

  @Column("varchar", {
    name: "CreatedBy",
    length: 50,
    default: () => "'system'",
  })
  createdBy: string;

  @Column("datetime", { name: "ModifiredDate", default: () => "getdate()" })
  modifiredDate: Date;

  @Column("varchar", {
    name: "ModifiredBy",
    length: 50,
    default: () => "'system'",
  })
  modifiredBy: string;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;

  @OneToOne(
    () => BhtnKhoadaotao,
    (bhtnKhoadaotao) => bhtnKhoadaotao.idKhoadaotao2
  )
  bhtnKhoadaotao: BhtnKhoadaotao;

  @OneToMany(() => TblDKyDtn, (tblDKyDtn) => tblDKyDtn.dkdtndmTruong)
  tblDKyDtns: TblDKyDtn[];

  @OneToMany(() => TblDKyHocnghe, (tblDKyHocnghe) => tblDKyHocnghe.idCosodaotao)
  tblDKyHocnghes: TblDKyHocnghe[];
}
