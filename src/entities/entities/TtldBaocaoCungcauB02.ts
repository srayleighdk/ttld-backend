import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { TtldBaocaoCungcau } from "./TtldBaocaoCungcau";

@Index("PK_ttldBaocaoCungcauB02", ["idBaocao", "idTemp", "groupLevel"], {
  unique: true,
})
@Entity("ttldBaocaoCungcauB02", { schema: "dbo" })
export class TtldBaocaoCungcauB02 {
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

  @Column("nvarchar", { name: "Dvt", nullable: true, length: 50 })
  dvt: string | null;

  @Column("int", { name: "Tongso" })
  tongso: number;

  @Column("int", { name: "DH" })
  dh: number;

  @Column("int", { name: "CD" })
  cd: number;

  @Column("int", { name: "TC" })
  tc: number;

  @Column("int", { name: "CNKT" })
  cnkt: number;

  @Column("int", { name: "LDPT" })
  ldpt: number;

  @ManyToOne(
    () => TtldBaocaoCungcau,
    (ttldBaocaoCungcau) => ttldBaocaoCungcau.ttldBaocaoCungcauBs2,
    { onDelete: "CASCADE", onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "IdBaocao", referencedColumnName: "idbaocao" }])
  idBaocao2: TtldBaocaoCungcau;
}
