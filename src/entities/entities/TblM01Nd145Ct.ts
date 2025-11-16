import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { TblM01Nd145 } from "./TblM01Nd145";

@Index("PK_tblM01ND145CT", ["idbaocao", "idUv"], { unique: true })
@Entity("tblM01ND145CT", { schema: "dbo" })
export class TblM01Nd145Ct {
  @Column("bigint", { primary: true, name: "Idbaocao" })
  idbaocao: string;

  @Column("bigint", { primary: true, name: "IdUV" })
  idUv: string;

  @Column("int", { name: "DisplayOrder" })
  displayOrder: number;

  @Column("varchar", { name: "MasoBHXH", nullable: true, length: 15 })
  masoBhxh: string | null;

  @Column("int", { name: "IdChucvu", nullable: true })
  idChucvu: number | null;

  @Column("bit", { name: "chkNhaQL", nullable: true })
  chkNhaQl: boolean | null;

  @Column("bit", { name: "chkCMKTCao", nullable: true })
  chkCmktCao: boolean | null;

  @Column("bit", { name: "chkCMKTTrung", nullable: true })
  chkCmktTrung: boolean | null;

  @Column("bit", { name: "chkCMKTKhac", nullable: true })
  chkCmktKhac: boolean | null;

  @Column("numeric", {
    name: "Hesoluong",
    nullable: true,
    precision: 6,
    scale: 2,
  })
  hesoluong: number | null;

  @Column("numeric", {
    name: "PhucapCV",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  phucapCv: number | null;

  @Column("numeric", {
    name: "ThamnienVK",
    nullable: true,
    precision: 6,
    scale: 2,
  })
  thamnienVk: number | null;

  @Column("numeric", {
    name: "ThamnienNghe",
    nullable: true,
    precision: 6,
    scale: 2,
  })
  thamnienNghe: number | null;

  @Column("numeric", {
    name: "PhucapLuong",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  phucapLuong: number | null;

  @Column("numeric", {
    name: "Khoankhac",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  khoankhac: number | null;

  @Column("datetime", {
    name: "NgayBDViecnang",
    nullable: true,
    default: () => "getdate()",
  })
  ngayBdViecnang: Date | null;

  @Column("datetime", {
    name: "NgayKTViecnang",
    nullable: true,
    default: () => "getdate()",
  })
  ngayKtViecnang: Date | null;

  @Column("datetime", {
    name: "NgayHDLDVothoihan",
    nullable: true,
    default: () => "getdate()",
  })
  ngayHdldVothoihan: Date | null;

  @Column("datetime", {
    name: "NgayBDHDCothoihan",
    nullable: true,
    default: () => "getdate()",
  })
  ngayBdhdCothoihan: Date | null;

  @Column("datetime", {
    name: "NgayKTHDCothoihan",
    nullable: true,
    default: () => "getdate()",
  })
  ngayKthdCothoihan: Date | null;

  @Column("datetime", {
    name: "NgayBDHDThuviec",
    nullable: true,
    default: () => "getdate()",
  })
  ngayBdhdThuviec: Date | null;

  @Column("datetime", {
    name: "NgayKTHDThuviec",
    nullable: true,
    default: () => "getdate()",
  })
  ngayKthdThuviec: Date | null;

  @Column("datetime", {
    name: "NgayBDBHXHBB",
    nullable: true,
    default: () => "getdate()",
  })
  ngayBdbhxhbb: Date | null;

  @Column("datetime", {
    name: "NgayKTBHXHBB",
    nullable: true,
    default: () => "getdate()",
  })
  ngayKtbhxhbb: Date | null;

  @Column("bigint", { name: "IdPhieu28" })
  idPhieu28: string;

  @Column("nvarchar", { name: "Ghichu", nullable: true, length: 255 })
  ghichu: string | null;

  @Column("bit", { name: "Status" })
  status: boolean;

  @ManyToOne(() => TblM01Nd145, (tblM01Nd145) => tblM01Nd145.tblM01Nd145Cts, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "Idbaocao", referencedColumnName: "idbaocao" }])
  idbaocao2: TblM01Nd145;
}
