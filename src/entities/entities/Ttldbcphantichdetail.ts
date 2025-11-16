import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { Ttldbcphantich } from "./Ttldbcphantich";

@Index("PK_ttldbcphantichdetail", ["id", "idBaocao"], { unique: true })
@Entity("ttldbcphantichdetail", { schema: "dbo" })
export class Ttldbcphantichdetail {
  @Column("int", { primary: true, name: "Id" })
  id: number;

  @Column("bigint", { primary: true, name: "IdBaocao" })
  idBaocao: string;

  @Column("int", { name: "DisplayOrder" })
  displayOrder: number;

  @Column("varchar", { name: "Thutu", nullable: true, length: 50 })
  thutu: string | null;

  @Column("nvarchar", { name: "Tieumuc", nullable: true, length: 255 })
  tieumuc: string | null;

  @Column("varchar", { name: "Phanloai", nullable: true, length: 50 })
  phanloai: string | null;

  @Column("varchar", { name: "Keyword", nullable: true, length: 10 })
  keyword: string | null;

  @Column("numeric", {
    name: "Sokehoach",
    nullable: true,
    precision: 18,
    scale: 2,
  })
  sokehoach: number | null;

  @Column("numeric", {
    name: "Kytruoc",
    nullable: true,
    precision: 18,
    scale: 2,
  })
  kytruoc: number | null;

  @Column("numeric", {
    name: "Kylienke",
    nullable: true,
    precision: 18,
    scale: 2,
  })
  kylienke: number | null;

  @Column("numeric", {
    name: "Kybaocao",
    nullable: true,
    precision: 18,
    scale: 2,
  })
  kybaocao: number | null;

  @Column("nvarchar", { name: "Noidung", nullable: true })
  noidung: string | null;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;

  @Column("bit", { name: "IsHeader", default: () => "(0)" })
  isHeader: boolean;

  @ManyToOne(
    () => Ttldbcphantich,
    (ttldbcphantich) => ttldbcphantich.ttldbcphantichdetails,
    { onDelete: "CASCADE", onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "IdBaocao", referencedColumnName: "idBaocao" }])
  idBaocao2: Ttldbcphantich;
}
