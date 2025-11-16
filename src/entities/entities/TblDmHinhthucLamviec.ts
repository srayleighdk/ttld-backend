import { Column, Entity, Index, OneToMany } from "typeorm";
import { TblTuyenDung } from "./TblTuyenDung";

@Index("PK_tblDmHinhthucLamviec", ["id"], { unique: true })
@Entity("tblDmHinhthucLamviec", { schema: "dbo" })
export class TblDmHinhthucLamviec {
  @Column("varchar", { primary: true, name: "id", length: 2 })
  id: string;

  @Column("nvarchar", { name: "ten", nullable: true, length: 128 })
  ten: string | null;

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

  @OneToMany(() => TblTuyenDung, (tblTuyenDung) => tblTuyenDung.idHinhthucLv)
  tblTuyenDungs: TblTuyenDung[];
}
