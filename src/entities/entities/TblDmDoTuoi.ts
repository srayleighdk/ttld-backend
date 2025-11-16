import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("PK_tblDmDoTuoi", ["idDoTuoi"], { unique: true })
@Entity("tblDmDoTuoi", { schema: "dbo" })
export class TblDmDoTuoi {
  @PrimaryGeneratedColumn({ type: "int", name: "IdDoTuoi" })
  idDoTuoi: number;

  @Column("nvarchar", { name: "TenDoTuoi", length: 50 })
  tenDoTuoi: string;

  @Column("int", { name: "TuoiMin", nullable: true, default: () => "(0)" })
  tuoiMin: number | null;

  @Column("int", { name: "TuoiMax", nullable: true, default: () => "(60)" })
  tuoiMax: number | null;

  @Column("int", { name: "DisplayOrder", default: () => "(0)" })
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
}
