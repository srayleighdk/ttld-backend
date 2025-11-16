import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { BhtnVeTinh } from "./BhtnVeTinh";

@Index("PK_tblDmVetinhXa", ["idVetinh", "idXa", "idTinh"], { unique: true })
@Entity("tblDmVetinhXa", { schema: "dbo" })
export class TblDmVetinhXa {
  @Column("uniqueidentifier", { primary: true, name: "IdVetinh" })
  idVetinh: string;

  @Column("nvarchar", { name: "Ten", nullable: true, length: 255 })
  ten: string | null;

  @Column("int", { primary: true, name: "IdXa" })
  idXa: number;

  @Column("int", { primary: true, name: "IdTinh" })
  idTinh: number;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;

  @ManyToOne(() => BhtnVeTinh, (bhtnVeTinh) => bhtnVeTinh.tblDmVetinhXas, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "IdVetinh", referencedColumnName: "id" }])
  idVetinh2: BhtnVeTinh;
}
