import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { TblNhaTuyenDung } from "./TblNhaTuyenDung";
import { TblDmGoidichvu } from "./TblDmGoidichvu";

@Index("PK_tblDKyGoi", ["id"], { unique: true })
@Entity("tblDKyGoi", { schema: "dbo" })
export class TblDKyGoi {
  @PrimaryGeneratedColumn({ type: "bigint", name: "Id" })
  id: string;

  @Column("varchar", { name: "Masothue", nullable: true, length: 20 })
  masothue: string | null;

  @Column("datetime", { name: "Ngaydk", default: () => "getdate()" })
  ngaydk: Date;

  @Column("datetime", { name: "StartDate", default: () => "getdate()" })
  startDate: Date;

  @Column("int", { name: "Songaydung", nullable: true })
  songaydung: number | null;

  @Column("int", { name: "SoDiemGold", nullable: true })
  soDiemGold: number | null;

  @Column("datetime", { name: "Ngayhethan", default: () => "getdate()" })
  ngayhethan: Date;

  @Column("numeric", {
    name: "Sotien",
    precision: 18,
    scale: 0,
    default: () => "(0)",
  })
  sotien: number;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;

  @Column("bit", { name: "Danop", default: () => "(0)" })
  danop: boolean;

  @Column("datetime", { name: "NgayNop", default: () => "getdate()" })
  ngayNop: Date;

  @Column("nvarchar", { name: "Ghichu", nullable: true, length: 50 })
  ghichu: string | null;

  @Column("nvarchar", { name: "Manoptien", nullable: true, length: 4000 })
  manoptien: string | null;

  @ManyToOne(
    () => TblNhaTuyenDung,
    (tblNhaTuyenDung) => tblNhaTuyenDung.tblDKyGois,
    { onDelete: "CASCADE", onUpdate: "CASCADE" }
  )
  @JoinColumn([
    { name: "IdDoanhnghiep", referencedColumnName: "idDoanhNghiep" },
  ])
  idDoanhnghiep: TblNhaTuyenDung;

  @ManyToOne(
    () => TblDmGoidichvu,
    (tblDmGoidichvu) => tblDmGoidichvu.tblDKyGois,
    { onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "IdGoi", referencedColumnName: "idGoi" }])
  idGoi: TblDmGoidichvu;
}
