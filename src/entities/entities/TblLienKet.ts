import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("PK_tb_lienket", ["id"], { unique: true })
@Entity("tblLienKet", { schema: "dbo" })
export class TblLienKet {
  @PrimaryGeneratedColumn({ type: "int", name: "id" })
  id: number;

  @Column("nvarchar", { name: "tieu_de", length: 255 })
  tieuDe: string;

  @Column("varchar", { name: "lien_ket", length: 255 })
  lienKet: string;

  @Column("varchar", { name: "LinkSlide", nullable: true, length: 50 })
  linkSlide: string | null;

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

  @Column("int", { name: "IdType", nullable: true })
  idType: number | null;

  @Column("bit", { name: "isDetail", default: () => "(0)" })
  isDetail: boolean;
}
