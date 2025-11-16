import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("PK_thCovieclamtheoNhomnganh", ["id"], { unique: true })
@Entity("thCovieclamtheoNhomnganh", { schema: "dbo" })
export class ThCovieclamtheoNhomnganh {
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

  @Column("int", { name: "NLTS", nullable: true })
  nlts: number | null;

  @Column("int", { name: "CNXD", nullable: true })
  cnxd: number | null;

  @Column("int", { name: "DV", nullable: true })
  dv: number | null;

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
