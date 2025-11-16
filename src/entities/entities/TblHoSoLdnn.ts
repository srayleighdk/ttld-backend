import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("PK_tblHoSoLDNN", ["idUv"], { unique: true })
@Entity("tblHoSoLDNN", { schema: "dbo" })
export class TblHoSoLdnn {
  @PrimaryGeneratedColumn({ type: "bigint", name: "idUV" })
  idUv: string;

  @Column("varchar", { name: "Maso", length: 50 })
  maso: string;

  @Column("datetime", { name: "NgayGS", default: () => "getdate()" })
  ngayGs: Date;

  @Column("nvarchar", { name: "Hoten", length: 50 })
  hoten: string;

  @Column("datetime", { name: "Ngaysinh", default: () => "getdate()" })
  ngaysinh: Date;

  @Column("int", { name: "IdGioitinh", nullable: true })
  idGioitinh: number | null;

  @Column("int", { name: "IdQuoctich", nullable: true })
  idQuoctich: number | null;

  @Column("nvarchar", { name: "SoHochieu", nullable: true, length: 50 })
  soHochieu: string | null;

  @Column("datetime", {
    name: "Ngaycap",
    nullable: true,
    default: () => "getdate()",
  })
  ngaycap: Date | null;

  @Column("datetime", {
    name: "Giatriden",
    nullable: true,
    default: () => "getdate()",
  })
  giatriden: Date | null;

  @Column("int", { name: "IdChucdanh", nullable: true })
  idChucdanh: number | null;

  @Column("int", { name: "IdNghecongviec", nullable: true })
  idNghecongviec: number | null;

  @Column("varchar", { name: "IdHinhthuclamviec", nullable: true, length: 2 })
  idHinhthuclamviec: string | null;

  @Column("nvarchar", { name: "SoGiayphep", nullable: true, length: 50 })
  soGiayphep: string | null;

  @Column("datetime", {
    name: "GtTungay",
    nullable: true,
    default: () => "getdate()",
  })
  gtTungay: Date | null;

  @Column("datetime", {
    name: "Gtdenngay",
    nullable: true,
    default: () => "getdate()",
  })
  gtdenngay: Date | null;

  @Column("bit", { name: "chkKhongduDK", nullable: true, default: () => "(0)" })
  chkKhongduDk: boolean | null;

  @Column("nvarchar", { name: "SoGiayphep1", nullable: true, length: 50 })
  soGiayphep1: string | null;

  @Column("datetime", {
    name: "GtTungay1",
    nullable: true,
    default: () => "getdate()",
  })
  gtTungay1: Date | null;

  @Column("datetime", {
    name: "Gtdenngay1",
    nullable: true,
    default: () => "getdate()",
  })
  gtdenngay1: Date | null;

  @Column("bit", {
    name: "chkKhongduDK1",
    nullable: true,
    default: () => "(0)",
  })
  chkKhongduDk1: boolean | null;

  @Column("nvarchar", { name: "SoGiayphep2", nullable: true, length: 50 })
  soGiayphep2: string | null;

  @Column("datetime", {
    name: "GtTungay2",
    nullable: true,
    default: () => "getdate()",
  })
  gtTungay2: Date | null;

  @Column("datetime", {
    name: "Gtdenngay2",
    nullable: true,
    default: () => "getdate()",
  })
  gtdenngay2: Date | null;

  @Column("bit", {
    name: "chkKhongduDK2",
    nullable: true,
    default: () => "(0)",
  })
  chkKhongduDk2: boolean | null;

  @Column("bit", {
    name: "chkKhongduoccapGP",
    nullable: true,
    default: () => "(0)",
  })
  chkKhongduoccapGp: boolean | null;

  @Column("datetime", {
    name: "DinhchiTungay",
    nullable: true,
    default: () => "getdate()",
  })
  dinhchiTungay: Date | null;

  @Column("datetime", {
    name: "DinhchiDenngay",
    nullable: true,
    default: () => "getdate()",
  })
  dinhchiDenngay: Date | null;

  @Column("bit", {
    name: "chkKhongduDKCapphep",
    nullable: true,
    default: () => "(0)",
  })
  chkKhongduDkCapphep: boolean | null;

  @Column("nvarchar", { name: "SoGiayphepThuhoi", nullable: true, length: 50 })
  soGiayphepThuhoi: string | null;

  @Column("nvarchar", { name: "Ghichu", nullable: true, length: 255 })
  ghichu: string | null;
}
