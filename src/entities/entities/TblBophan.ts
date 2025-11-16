import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { TblPhongban } from "./TblPhongban";

@Index("PK_tblBophan", ["maphong", "mabp"], { unique: true })
@Entity("tblBophan", { schema: "dbo" })
export class TblBophan {
  @Column("varchar", { primary: true, name: "maphong", length: 4 })
  maphong: string;

  @Column("varchar", { primary: true, name: "mabp", length: 4 })
  mabp: string;

  @Column("nvarchar", { name: "tenbp", nullable: true, length: 255 })
  tenbp: string | null;

  @Column("int", { name: "DisplayOrder", default: () => "(0)" })
  displayOrder: number;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;

  @Column("bit", { name: "Shared", default: () => "(0)" })
  shared: boolean;

  @ManyToOne(() => TblPhongban, (tblPhongban) => tblPhongban.tblBophans, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "maphong", referencedColumnName: "maphong" }])
  maphong2: TblPhongban;
}
