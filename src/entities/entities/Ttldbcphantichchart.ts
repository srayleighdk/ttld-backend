import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { Ttldbcphantich } from "./Ttldbcphantich";

@Index("PK_ttldbcphantichchart", ["id", "idBaocao", "displayOrder"], {
  unique: true,
})
@Entity("ttldbcphantichchart", { schema: "dbo" })
export class Ttldbcphantichchart {
  @Column("int", { primary: true, name: "Id" })
  id: number;

  @Column("bigint", { primary: true, name: "IdBaocao" })
  idBaocao: string;

  @Column("int", { primary: true, name: "DisplayOrder" })
  displayOrder: number;

  @Column("nvarchar", { name: "Diengiai", nullable: true, length: 50 })
  diengiai: string | null;

  @Column("numeric", {
    name: "Kytruoc",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  kytruoc: number | null;

  @Column("numeric", {
    name: "Kylienke",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  kylienke: number | null;

  @Column("numeric", {
    name: "Kybaocao",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  kybaocao: number | null;

  @ManyToOne(
    () => Ttldbcphantich,
    (ttldbcphantich) => ttldbcphantich.ttldbcphantichcharts,
    { onDelete: "CASCADE", onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "IdBaocao", referencedColumnName: "idBaocao" }])
  idBaocao2: Ttldbcphantich;
}
