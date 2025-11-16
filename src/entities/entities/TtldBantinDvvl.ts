import {
  Column,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { TtldBantinDvvlChitiet } from "./TtldBantinDvvlChitiet";
import { TtldDubaoNghanh } from "./TtldDubaoNghanh";

@Index("PK_ttldBantinDVVL", ["idBantin"], { unique: true })
@Entity("ttldBantinDVVL", { schema: "dbo" })
export class TtldBantinDvvl {
  @PrimaryGeneratedColumn({ type: "bigint", name: "IdBantin" })
  idBantin: string;

  @Column("varchar", { name: "Maso", length: 20 })
  maso: string;

  @Column("int", { name: "Idky" })
  idky: number;

  @Column("int", { name: "Quy" })
  quy: number;

  @Column("int", { name: "Thang" })
  thang: number;

  @Column("int", { name: "Nam" })
  nam: number;

  @Column("int", { name: "IdLoaiBantin" })
  idLoaiBantin: number;

  @Column("varchar", { name: "Madonvi", length: 15 })
  madonvi: string;

  @Column("datetime", { name: "Ngay", default: () => "getdate()" })
  ngay: Date;

  @Column("nvarchar", { name: "Tieude", nullable: true, length: 255 })
  tieude: string | null;

  @Column("int", { name: "DisplayOrder" })
  displayOrder: number;

  @Column("nvarchar", { name: "FileLink", nullable: true, length: 500 })
  fileLink: string | null;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;

  @Column("bit", { name: "CheckByBanBT", default: () => "(0)" })
  checkByBanBt: boolean;

  @Column("varchar", { name: "MaTBBT", nullable: true, length: 15 })
  maTbbt: string | null;

  @Column("bit", { name: "CheckByVT", default: () => "(0)" })
  checkByVt: boolean;

  @Column("varchar", { name: "MaVT", nullable: true, length: 15 })
  maVt: string | null;

  @Column("bit", { name: "CheckByTP", default: () => "(0)" })
  checkByTp: boolean;

  @Column("varchar", { name: "MaTP", nullable: true, length: 15 })
  maTp: string | null;

  @Column("bit", { name: "CheckByTBT", nullable: true })
  checkByTbt: boolean | null;

  @Column("varchar", { name: "MaTBT", nullable: true, length: 15 })
  maTbt: string | null;

  @Column("bit", { name: "Phathanh", default: () => "(0)" })
  phathanh: boolean;

  @Column("datetime", { name: "CreatedDate", default: () => "getdate()" })
  createdDate: Date;

  @Column("varchar", {
    name: "CreatedBy",
    length: 50,
    default: () => "'SYSTEM'",
  })
  createdBy: string;

  @Column("datetime", { name: "ModifiredDate", default: () => "getdate()" })
  modifiredDate: Date;

  @Column("varchar", {
    name: "ModifiredBy",
    length: 50,
    default: () => "'SYSTEM'",
  })
  modifiredBy: string;

  @Column("varchar", { name: "NamQuyThang", nullable: true, length: 90 })
  namQuyThang: string | null;

  @Column("int", { name: "IdDot" })
  idDot: number;

  @Column("nvarchar", { name: "Ghichu", nullable: true, length: 500 })
  ghichu: string | null;

  @Column("image", { name: "imgChart", nullable: true })
  imgChart: Buffer | null;

  @Column("numeric", {
    name: "TongLD",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  tongLd: number | null;

  @Column("numeric", {
    name: "Tongcung",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  tongcung: number | null;

  @Column("numeric", {
    name: "Tongcau",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  tongcau: number | null;

  @Column("numeric", {
    name: "TongcungDTN",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  tongcungDtn: number | null;

  @Column("numeric", {
    name: "TongcauDTN",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  tongcauDtn: number | null;

  @Column("int", { name: "Namgoc", default: () => "datepart(year,getdate())" })
  namgoc: number;

  @Column("int", { name: "NamDB", default: () => "datepart(year,getdate())" })
  namDb: number;

  @Column("int", { name: "NamTK", default: () => "datepart(year,getdate())" })
  namTk: number;

  @Column("nvarchar", { name: "ImgWeb", nullable: true, length: 255 })
  imgWeb: string | null;

  @Column("int", { name: "luotxem", nullable: true })
  luotxem: number | null;

  @Column("nvarchar", { name: "FilePath", nullable: true, length: 255 })
  filePath: string | null;

  @OneToMany(
    () => TtldBantinDvvlChitiet,
    (ttldBantinDvvlChitiet) => ttldBantinDvvlChitiet.idBantin2
  )
  ttldBantinDvvlChitiets: TtldBantinDvvlChitiet[];

  @OneToMany(
    () => TtldDubaoNghanh,
    (ttldDubaoNghanh) => ttldDubaoNghanh.idbantin2
  )
  ttldDubaoNghanhs: TtldDubaoNghanh[];
}
