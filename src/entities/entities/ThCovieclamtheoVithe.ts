import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("PK_thCovieclamtheoVithe", ["id"], { unique: true })
@Entity("thCovieclamtheoVithe", { schema: "dbo" })
export class ThCovieclamtheoVithe {
  @PrimaryGeneratedColumn({ type: "bigint", name: "Id" })
  id: string;

  @Column("varchar", { name: "Madonvi", length: 15 })
  madonvi: string;

  @Column("int", { name: "Thangbc" })
  thangbc: number;

  @Column("int", { name: "Nambc" })
  nambc: number;

  @Column("int", { name: "Tongso", nullable: true })
  tongso: number | null;

  @Column("int", { name: "CHUCSKD", nullable: true })
  chucskd: number | null;

  @Column("int", { name: "TULAM", nullable: true })
  tulam: number | null;

  @Column("int", { name: "LDGIADINH", nullable: true })
  ldgiadinh: number | null;

  @Column("int", { name: "LAMCONG", nullable: true })
  lamcong: number | null;

  @Column("int", { name: "HTX", nullable: true })
  htx: number | null;

  @Column("int", { name: "KHAC", nullable: true })
  khac: number | null;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;

  @Column("varchar", { name: "matinh", nullable: true, length: 2 })
  matinh: string | null;

  @Column("varchar", { name: "mahuyen", nullable: true, length: 5 })
  mahuyen: string | null;

  @Column("varchar", { name: "maxa", nullable: true, length: 8 })
  maxa: string | null;
}
