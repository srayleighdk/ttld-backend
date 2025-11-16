import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("PK_thLaodongKhuyettat", ["id"], { unique: true })
@Entity("thLaodongKhuyettat", { schema: "dbo" })
export class ThLaodongKhuyettat {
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

  @Column("int", { name: "Nam", nullable: true })
  nam: number | null;

  @Column("int", { name: "Nu", nullable: true })
  nu: number | null;

  @Column("int", { name: "ChuaDTN", nullable: true })
  chuaDtn: number | null;

  @Column("int", { name: "DaDTN", nullable: true })
  daDtn: number | null;

  @Column("int", { name: "Chuacovl", nullable: true })
  chuacovl: number | null;

  @Column("int", { name: "DacoVL", nullable: true })
  dacoVl: number | null;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;

  @Column("varchar", { name: "matinh", nullable: true, length: 2 })
  matinh: string | null;

  @Column("varchar", { name: "mahuyen", nullable: true, length: 5 })
  mahuyen: string | null;

  @Column("varchar", { name: "maxa", nullable: true, length: 8 })
  maxa: string | null;
}
