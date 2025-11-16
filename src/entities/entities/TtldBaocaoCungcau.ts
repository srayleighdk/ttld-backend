import { Column, Entity, Index, OneToMany } from "typeorm";
import { TtldBaocaoCungcauB01 } from "./TtldBaocaoCungcauB01";
import { TtldBaocaoCungcauB02 } from "./TtldBaocaoCungcauB02";
import { TtldBaocaoCungcauB03 } from "./TtldBaocaoCungcauB03";

@Index("PK_ttldBaocaoCungcau", ["idbaocao"], { unique: true })
@Entity("ttldBaocaoCungcau", { schema: "dbo" })
export class TtldBaocaoCungcau {
  @Column("bigint", { primary: true, name: "Idbaocao" })
  idbaocao: string;

  @Column("nvarchar", { name: "Sobaocao", nullable: true, length: 50 })
  sobaocao: string | null;

  @Column("datetime", { name: "Ngay", nullable: true })
  ngay: Date | null;

  @Column("varchar", { name: "Madonvi", nullable: true, length: 15 })
  madonvi: string | null;

  @Column("nvarchar", { name: "Tieude", nullable: true, length: 255 })
  tieude: string | null;

  @Column("nvarchar", { name: "Noinhan", nullable: true, length: 255 })
  noinhan: string | null;

  @Column("int", { name: "Quy", nullable: true })
  quy: number | null;

  @Column("int", { name: "Nam", nullable: true })
  nam: number | null;

  @Column("int", { name: "DisplayOrder", nullable: true })
  displayOrder: number | null;

  @Column("int", { name: "IdTemp", nullable: true })
  idTemp: number | null;

  @Column("nvarchar", { name: "Tinhhinhchung", nullable: true })
  tinhhinhchung: string | null;

  @Column("int", { name: "TongsoDN", nullable: true })
  tongsoDn: number | null;

  @Column("int", { name: "TongsoVL", nullable: true })
  tongsoVl: number | null;

  @Column("nvarchar", { name: "NhucauTD", nullable: true })
  nhucauTd: string | null;

  @Column("nvarchar", { name: "NhucautheoTD", nullable: true })
  nhucautheoTd: string | null;

  @Column("nvarchar", { name: "NhucautheoNN", nullable: true })
  nhucautheoNn: string | null;

  @Column("nvarchar", { name: "Nhucautimviec", nullable: true })
  nhucautimviec: string | null;

  @Column("nvarchar", { name: "CungTheoNhomnhge", nullable: true })
  cungTheoNhomnhge: string | null;

  @Column("nvarchar", { name: "CungTheoTrinhdo", nullable: true })
  cungTheoTrinhdo: string | null;

  @Column("nvarchar", { name: "DanhgiaTheoTrinhdo", nullable: true })
  danhgiaTheoTrinhdo: string | null;

  @Column("nvarchar", { name: "DanhgiatheoNhomnghe", nullable: true })
  danhgiatheoNhomnghe: string | null;

  @Column("nvarchar", { name: "DanhgiaketquaP1", nullable: true })
  danhgiaketquaP1: string | null;

  @Column("nvarchar", { name: "DanhgiaketquaP2", nullable: true })
  danhgiaketquaP2: string | null;

  @Column("nvarchar", { name: "DanhgiaketquaP3", nullable: true })
  danhgiaketquaP3: string | null;

  @Column("nvarchar", { name: "ChinhsachBHTN", nullable: true })
  chinhsachBhtn: string | null;

  @Column("nvarchar", { name: "XuhuongTTLD", nullable: true })
  xuhuongTtld: string | null;

  @Column("nvarchar", { name: "XuhuongCauLD", nullable: true })
  xuhuongCauLd: string | null;

  @Column("nvarchar", { name: "XuhuongCungLD", nullable: true })
  xuhuongCungLd: string | null;

  @Column("nvarchar", { name: "XuhuongThatnghiep", nullable: true })
  xuhuongThatnghiep: string | null;

  @Column("nvarchar", { name: "XuhuongLDNN", nullable: true })
  xuhuongLdnn: string | null;

  @Column("nvarchar", { name: "Ghichu", nullable: true, length: 255 })
  ghichu: string | null;

  @Column("bit", { name: "Status", nullable: true })
  status: boolean | null;

  @Column("bit", { name: "DuyetPhathanh", nullable: true })
  duyetPhathanh: boolean | null;

  @Column("varchar", { name: "IdDuyetBaocao", nullable: true, length: 50 })
  idDuyetBaocao: string | null;

  @OneToMany(
    () => TtldBaocaoCungcauB01,
    (ttldBaocaoCungcauB01) => ttldBaocaoCungcauB01.idBaocao2
  )
  ttldBaocaoCungcauBs: TtldBaocaoCungcauB01[];

  @OneToMany(
    () => TtldBaocaoCungcauB02,
    (ttldBaocaoCungcauB02) => ttldBaocaoCungcauB02.idBaocao2
  )
  ttldBaocaoCungcauBs2: TtldBaocaoCungcauB02[];

  @OneToMany(
    () => TtldBaocaoCungcauB03,
    (ttldBaocaoCungcauB03) => ttldBaocaoCungcauB03.idBaocao2
  )
  ttldBaocaoCungcauBs3: TtldBaocaoCungcauB03[];
}
