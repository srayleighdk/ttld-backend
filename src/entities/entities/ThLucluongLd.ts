import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("PK_thLucluongLD", ["id"], { unique: true })
@Entity("thLucluongLD", { schema: "dbo" })
export class ThLucluongLd {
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

  @Column("int", { name: "Nam_Khuyettat", nullable: true })
  namKhuyettat: number | null;

  @Column("int", { name: "Nu_Khuyettat", nullable: true })
  nuKhuyettat: number | null;

  @Column("int", { name: "ThanhThi", nullable: true })
  thanhThi: number | null;

  @Column("int", { name: "NongThon", nullable: true })
  nongThon: number | null;

  @Column("int", { name: "Duoidotuoi", nullable: true })
  duoidotuoi: number | null;

  @Column("int", { name: "Trongdotuoi", nullable: true })
  trongdotuoi: number | null;

  @Column("int", { name: "Trendotuoi", nullable: true })
  trendotuoi: number | null;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;

  @Column("varchar", { name: "matinh", nullable: true, length: 2 })
  matinh: string | null;

  @Column("varchar", { name: "mahuyen", nullable: true, length: 5 })
  mahuyen: string | null;

  @Column("varchar", { name: "maxa", nullable: true, length: 8 })
  maxa: string | null;
}
