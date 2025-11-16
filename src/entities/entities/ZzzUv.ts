import { Column, Entity, Index } from "typeorm";

@Index("PK_zzzUV", ["sott"], { unique: true })
@Entity("zzzUV", { schema: "dbo" })
export class ZzzUv {
  @Column("int", { primary: true, name: "sott" })
  sott: number;

  @Column("nvarchar", { name: "hoten", nullable: true, length: 50 })
  hoten: string | null;

  @Column("varchar", { name: "socccd", nullable: true, length: 20 })
  socccd: string | null;
}
