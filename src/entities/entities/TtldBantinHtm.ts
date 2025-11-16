import {
  Column,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { TtldBantinHtMchitiet } from "./TtldBantinHtMchitiet";

@Index("PK_ttldBantinHTM", ["idbantin"], { unique: true })
@Entity("ttldBantinHTM", { schema: "dbo" })
export class TtldBantinHtm {
  @PrimaryGeneratedColumn({ type: "bigint", name: "Idbantin" })
  idbantin: string;

  @Column("int", { name: "Idky" })
  idky: number;

  @Column("int", { name: "IdDot" })
  idDot: number;

  @Column("int", { name: "Nam" })
  nam: number;

  @Column("nvarchar", { name: "Tieude", nullable: true, length: 255 })
  tieude: string | null;

  @Column("nvarchar", { name: "Noidung", nullable: true })
  noidung: string | null;

  @Column("bit", { name: "Status", nullable: true })
  status: boolean | null;

  @Column("bit", { name: "CheckByBanBT", nullable: true })
  checkByBanBt: boolean | null;

  @Column("varchar", { name: "MaTBBT", nullable: true, length: 15 })
  maTbbt: string | null;

  @Column("bit", { name: "CheckByVT", nullable: true })
  checkByVt: boolean | null;

  @Column("varchar", { name: "MaVT", nullable: true, length: 15 })
  maVt: string | null;

  @Column("bit", { name: "CheckByTP", nullable: true })
  checkByTp: boolean | null;

  @Column("varchar", { name: "MaTP", nullable: true, length: 15 })
  maTp: string | null;

  @Column("bit", { name: "CheckByTBT", nullable: true })
  checkByTbt: boolean | null;

  @Column("varchar", { name: "MaTBT", nullable: true, length: 15 })
  maTbt: string | null;

  @Column("bit", { name: "Phathanh", nullable: true })
  phathanh: boolean | null;

  @Column("datetime", { name: "CreatedDate" })
  createdDate: Date;

  @Column("varchar", { name: "CreatedBy", length: 50 })
  createdBy: string;

  @Column("datetime", { name: "ModifiredDate" })
  modifiredDate: Date;

  @Column("varchar", { name: "ModifiredBy", length: 50 })
  modifiredBy: string;

  @OneToMany(
    () => TtldBantinHtMchitiet,
    (ttldBantinHtMchitiet) => ttldBantinHtMchitiet.idbantin2
  )
  ttldBantinHtMchitiets: TtldBantinHtMchitiet[];
}
