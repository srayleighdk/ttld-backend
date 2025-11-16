import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("PK_thLaodongtheoloaihinhDN", ["id"], { unique: true })
@Entity("thLaodongtheoloaihinhDN", { schema: "dbo" })
export class ThLaodongtheoloaihinhDn {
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

  @Column("int", { name: "NN", nullable: true })
  nn: number | null;

  @Column("int", { name: "TN", nullable: true })
  tn: number | null;

  @Column("int", { name: "FDI", nullable: true })
  fdi: number | null;

  @Column("int", { name: "CQN", nullable: true })
  cqn: number | null;

  @Column("int", { name: "HKD", nullable: true })
  hkd: number | null;

  @Column("int", { name: "CN", nullable: true })
  cn: number | null;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;

  @Column("varchar", { name: "matinh", nullable: true, length: 2 })
  matinh: string | null;

  @Column("varchar", { name: "mahuyen", nullable: true, length: 5 })
  mahuyen: string | null;

  @Column("varchar", { name: "maxa", nullable: true, length: 8 })
  maxa: string | null;
}
