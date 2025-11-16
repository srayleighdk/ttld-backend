import { Column, Entity, Index } from "typeorm";

@Index("PK_ttldDansoB4_1", ["matinh", "idNhomtuoi", "idGiotinh"], {
  unique: true,
})
@Entity("ttldDansoB4", { schema: "dbo" })
export class TtldDansoB4 {
  @Column("varchar", { primary: true, name: "Matinh", length: 2 })
  matinh: string;

  @Column("int", { primary: true, name: "IdNhomtuoi" })
  idNhomtuoi: number;

  @Column("int", { primary: true, name: "IdGiotinh" })
  idGiotinh: number;

  @Column("int", { name: "TuNam", nullable: true })
  tuNam: number | null;

  @Column("int", { name: "DenNam", nullable: true })
  denNam: number | null;

  @Column("numeric", { name: "Mx", nullable: true, precision: 18, scale: 5 })
  mx: number | null;

  @Column("numeric", { name: "Qx", nullable: true, precision: 18, scale: 5 })
  qx: number | null;

  @Column("numeric", { name: "Lx", nullable: true, precision: 18, scale: 0 })
  lx: number | null;

  @Column("numeric", { name: "Dx", nullable: true, precision: 18, scale: 0 })
  dx: number | null;

  @Column("numeric", { name: "Lxn", nullable: true, precision: 18, scale: 0 })
  lxn: number | null;

  @Column("numeric", { name: "Ex", nullable: true, precision: 18, scale: 5 })
  ex: number | null;

  @Column("numeric", { name: "Px", nullable: true, precision: 18, scale: 4 })
  px: number | null;

  @Column("numeric", { name: "Xs", nullable: true, precision: 18, scale: 5 })
  xs: number | null;
}
