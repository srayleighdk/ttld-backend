import { Column, Entity, Index } from "typeorm";

@Index("PK_bhtnloaidaotao", ["idloai"], { unique: true })
@Entity("bhtnLoaidaotao", { schema: "dbo" })
export class BhtnLoaidaotao {
  @Column("int", { primary: true, name: "Idloai" })
  idloai: number;

  @Column("nvarchar", { name: "Tenloai", nullable: true, length: 255 })
  tenloai: string | null;

  @Column("bit", { name: "Status", nullable: true })
  status: boolean | null;
}
