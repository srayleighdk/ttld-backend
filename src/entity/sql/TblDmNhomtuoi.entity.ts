import { Column, Entity, Index } from "typeorm";

@Index("PK_tblDmNhomtuoi", ["idNhomtuoi"], { unique: true })
@Entity("tblDmNhomtuoi", { schema: "dbo" })
export class TblDmNhomtuoi {
  @Column("int", { primary: true, name: "IdNhomtuoi" })
  idNhomtuoi: number;

  @Column("varchar", { name: "Tuoi", nullable: true, length: 10 })
  tuoi: string | null;

  @Column("varchar", { name: "Nhomtuoi", length: 10 })
  nhomtuoi: string;

  @Column("nvarchar", { name: "Ghichu", nullable: true, length: 50 })
  ghichu: string | null;
}
