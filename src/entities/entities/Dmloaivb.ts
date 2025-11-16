import { Column, Entity, Index, OneToMany } from "typeorm";
import { Tblvanban } from "./Tblvanban";

@Index("PK_dmloaivb", ["maLoai"], { unique: true })
@Entity("dmloaivb", { schema: "dbo" })
export class Dmloaivb {
  @Column("int", { name: "Displayorder" })
  displayorder: number;

  @Column("int", { primary: true, name: "MaLoai" })
  maLoai: number;

  @Column("nvarchar", { name: "TenLoai", nullable: true, length: 50 })
  tenLoai: string | null;

  @Column("nvarchar", { name: "Ghichu", nullable: true, length: 50 })
  ghichu: string | null;

  @Column("bit", { name: "Status" })
  status: boolean;

  @OneToMany(() => Tblvanban, (tblvanban) => tblvanban.maloai)
  tblvanbans: Tblvanban[];
}
