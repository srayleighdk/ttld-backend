import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { TtldBaocaoCungcau } from "./TtldBaocaoCungcau";

@Index("PK_ttldBaocaoCungcauB01", ["idBaocao", "idTemp", "groupLevel"], {
  unique: true,
})
@Entity("ttldBaocaoCungcauB01", { schema: "dbo" })
export class TtldBaocaoCungcauB01 {
  @Column("bigint", { primary: true, name: "IdBaocao" })
  idBaocao: string;

  @Column("int", { primary: true, name: "IdTemp" })
  idTemp: number;

  @Column("int", { primary: true, name: "GroupLevel" })
  groupLevel: number;

  @Column("varchar", { name: "Keycode", nullable: true, length: 20 })
  keycode: string | null;

  @Column("nvarchar", { name: "Chitieu", nullable: true, length: 255 })
  chitieu: string | null;

  @Column("int", { name: "Kytruoc" })
  kytruoc: number;

  @Column("int", { name: "Kylienke" })
  kylienke: number;

  @Column("int", { name: "Kybaocao" })
  kybaocao: number;

  @Column("nvarchar", { name: "Ghichu", nullable: true, length: 255 })
  ghichu: string | null;

  @ManyToOne(
    () => TtldBaocaoCungcau,
    (ttldBaocaoCungcau) => ttldBaocaoCungcau.ttldBaocaoCungcauBs,
    { onDelete: "CASCADE", onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "IdBaocao", referencedColumnName: "idbaocao" }])
  idBaocao2: TtldBaocaoCungcau;
}
