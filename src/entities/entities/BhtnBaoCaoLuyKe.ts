import { Column, Entity, Index } from "typeorm";

@Index("PK_bhtnBaoCaoLuyKe", ["id"], { unique: true })
@Entity("bhtnBaoCaoLuyKe", { schema: "dbo" })
export class BhtnBaoCaoLuyKe {
  @Column("uniqueidentifier", { primary: true, name: "Id" })
  id: string;

  @Column("int", { name: "NopHS_TCTN_LK", nullable: true })
  nopHsTctnLk: number | null;

  @Column("int", { name: "NopHSTinhKhac_TCTN_LK", nullable: true })
  nopHsTinhKhacTctnLk: number | null;

  @Column("int", { name: "NopHS_KhongDuDK_LK", nullable: true })
  nopHsKhongDuDkLk: number | null;

  @Column("int", { name: "QDHuongTCTN_LK", nullable: true })
  qdHuongTctnLk: number | null;

  @Column("int", { name: "QDNhoHon24Nam_LK", nullable: true })
  qdNhoHon24NamLk: number | null;

  @Column("int", { name: "QDTu25Den40Nam_LK", nullable: true })
  qdTu25Den40NamLk: number | null;

  @Column("int", { name: "QDLonHon40Nam_LK", nullable: true })
  qdLonHon40NamLk: number | null;

  @Column("int", { name: "QDNhoHon24Nu_LK", nullable: true })
  qdNhoHon24NuLk: number | null;

  @Column("int", { name: "QDTu25Den40Nu_LK", nullable: true })
  qdTu25Den40NuLk: number | null;

  @Column("int", { name: "QDLonHon40Nu_LK", nullable: true })
  qdLonHon40NuLk: number | null;

  @Column("int", { name: "QDHuyHuong_LK", nullable: true })
  qdHuyHuongLk: number | null;

  @Column("int", { name: "ChuyenHuongDi_LK", nullable: true })
  chuyenHuongDiLk: number | null;

  @Column("int", { name: "ChuyenHuongDen_LK", nullable: true })
  chuyenHuongDenLk: number | null;

  @Column("int", { name: "TamDungHuong_LK", nullable: true })
  tamDungHuongLk: number | null;

  @Column("int", { name: "TiepTucHuong_LK", nullable: true })
  tiepTucHuongLk: number | null;

  @Column("int", { name: "QD_ChamDut_LK", nullable: true })
  qdChamDutLk: number | null;

  @Column("int", { name: "CD_HetHuong_LK", nullable: true })
  cdHetHuongLk: number | null;

  @Column("int", { name: "CD_CoViecLam_LK", nullable: true })
  cdCoViecLamLk: number | null;

  @Column("int", { name: "CD_KoKB3Thang_LK", nullable: true })
  cdKoKb3ThangLk: number | null;

  @Column("int", { name: "CD_BiXuPhat_LK", nullable: true })
  cdBiXuPhatLk: number | null;

  @Column("int", { name: "CD_Khac_LK", nullable: true })
  cdKhacLk: number | null;

  @Column("int", { name: "TuVanGTVL_LK", nullable: true })
  tuVanGtvlLk: number | null;

  @Column("int", { name: "GTVL_LK", nullable: true })
  gtvlLk: number | null;

  @Column("int", { name: "HocNghe_LK", nullable: true })
  hocNgheLk: number | null;

  @Column("int", { name: "HocNghe_HuongTCTN_LK", nullable: true })
  hocNgheHuongTctnLk: number | null;

  @Column("float", { name: "TienTCTN_HN_LK", nullable: true, precision: 53 })
  tienTctnHnLk: number | null;

  @Column("float", { name: "TienTCTN_LK", nullable: true, precision: 53 })
  tienTctnLk: number | null;

  @Column("int", { name: "QD3Thang_LK", nullable: true })
  qd3ThangLk: number | null;

  @Column("float", { name: "TienTCTN3Thang_LK", nullable: true, precision: 53 })
  tienTctn3ThangLk: number | null;

  @Column("int", { name: "QD4Thang_LK", nullable: true })
  qd4ThangLk: number | null;

  @Column("float", { name: "TienTCTN4Thang_LK", nullable: true, precision: 53 })
  tienTctn4ThangLk: number | null;

  @Column("int", { name: "QD5Thang_LK", nullable: true })
  qd5ThangLk: number | null;

  @Column("float", { name: "TienTCTN5Thang_LK", nullable: true, precision: 53 })
  tienTctn5ThangLk: number | null;

  @Column("int", { name: "QD6Thang_LK", nullable: true })
  qd6ThangLk: number | null;

  @Column("float", { name: "TienTCTN6Thang_LK", nullable: true, precision: 53 })
  tienTctn6ThangLk: number | null;

  @Column("int", { name: "QD7Thang_LK", nullable: true })
  qd7ThangLk: number | null;

  @Column("float", { name: "TienTCTN7Thang_LK", nullable: true, precision: 53 })
  tienTctn7ThangLk: number | null;

  @Column("int", { name: "QD8Thang_LK", nullable: true })
  qd8ThangLk: number | null;

  @Column("float", { name: "TienTCTN8Thang_LK", nullable: true, precision: 53 })
  tienTctn8ThangLk: number | null;

  @Column("int", { name: "QD9Thang_LK", nullable: true })
  qd9ThangLk: number | null;

  @Column("float", { name: "TienTCTN9Thang_LK", nullable: true, precision: 53 })
  tienTctn9ThangLk: number | null;

  @Column("int", { name: "QD10Thang_LK", nullable: true })
  qd10ThangLk: number | null;

  @Column("float", {
    name: "TienTCTN10Thang_LK",
    nullable: true,
    precision: 53,
  })
  tienTctn10ThangLk: number | null;

  @Column("int", { name: "QD11Thang_LK", nullable: true })
  qd11ThangLk: number | null;

  @Column("float", {
    name: "TienTCTN11Thang_LK",
    nullable: true,
    precision: 53,
  })
  tienTctn11ThangLk: number | null;

  @Column("int", { name: "QD12Thang_LK", nullable: true })
  qd12ThangLk: number | null;

  @Column("float", {
    name: "TienTCTN12Thang_LK",
    nullable: true,
    precision: 53,
  })
  tienTctn12ThangLk: number | null;

  @Column("float", { name: "TienHN_LK", nullable: true, precision: 53 })
  tienHnLk: number | null;

  @Column("float", {
    name: "TienHN_HuongTCTN_LK",
    nullable: true,
    precision: 53,
  })
  tienHnHuongTctnLk: number | null;

  @Column("float", {
    name: "TienHN_KhongHuong_LK",
    nullable: true,
    precision: 53,
  })
  tienHnKhongHuongLk: number | null;

  @Column("float", {
    name: "MucHuongTCTN_BinhQuan_LK",
    nullable: true,
    precision: 53,
  })
  mucHuongTctnBinhQuanLk: number | null;

  @Column("int", { name: "LDHuongToiDa_LK", nullable: true })
  ldHuongToiDaLk: number | null;

  @Column("int", { name: "ThangHuongTCTN_BinhQuan_LK", nullable: true })
  thangHuongTctnBinhQuanLk: number | null;

  @Column("int", { name: "Thang", nullable: true })
  thang: number | null;

  @Column("int", { name: "Nam", nullable: true })
  nam: number | null;

  @Column("int", { name: "PortalId", nullable: true })
  portalId: number | null;

  @Column("int", { name: "QD3den6Thang_LK", nullable: true })
  qd3den6ThangLk: number | null;

  @Column("int", { name: "QD7den12Thang_LK", nullable: true })
  qd7den12ThangLk: number | null;

  @Column("float", {
    name: "TienTCTN7den12Thang_LK",
    nullable: true,
    precision: 53,
  })
  tienTctn7den12ThangLk: number | null;

  @Column("float", {
    name: "TienTCTN3den6Thang_LK",
    nullable: true,
    precision: 53,
  })
  tienTctn3den6ThangLk: number | null;

  @Column("datetime", { name: "NgayTK", nullable: true })
  ngayTk: Date | null;
}
