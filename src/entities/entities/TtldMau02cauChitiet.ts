import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { TblDmBacDaoTaoC2 } from "./TblDmBacDaoTaoC2";
import { TtldMau02cau } from "./TtldMau02cau";

@Index("PK_ttldMau02cauChitiet", ["id", "idphieu"], { unique: true })
@Entity("ttldMau02cauChitiet", { schema: "dbo" })
export class TtldMau02cauChitiet {
  @Column("int", { primary: true, name: "Id" })
  id: number;

  @Column("bigint", { primary: true, name: "Idphieu" })
  idphieu: string;

  @Column("int", { name: "Idbaocao", nullable: true })
  idbaocao: number | null;

  @Column("nvarchar", { name: "TenNghe", nullable: true, length: 255 })
  tenNghe: string | null;

  @Column("int", { name: "IdChucdanh" })
  idChucdanh: number;

  @Column("int", { name: "Soluongtd", default: () => "(0)" })
  soluongtd: number;

  @Column("int", { name: "Nam", default: () => "(0)" })
  nam: number;

  @Column("int", { name: "Nu", default: () => "(0)" })
  nu: number;

  @Column("int", { name: "DisplayOrder", default: () => "(0)" })
  displayOrder: number;

  @Column("bit", { name: "Status", nullable: true })
  status: boolean | null;

  @ManyToOne(
    () => TblDmBacDaoTaoC2,
    (tblDmBacDaoTaoC2) => tblDmBacDaoTaoC2.ttldMau02cauChitiets,
    { onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "Idc2", referencedColumnName: "idc2" }])
  idc: TblDmBacDaoTaoC2;

  @ManyToOne(
    () => TtldMau02cau,
    (ttldMau02cau) => ttldMau02cau.ttldMau02cauChitiets,
    { onDelete: "CASCADE", onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "Idphieu", referencedColumnName: "idphieu" }])
  idphieu2: TtldMau02cau;
}
