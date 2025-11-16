import { Column, Entity, Index } from "typeorm";

@Index("PK_bhtnHoSo", ["id"], { unique: true })
@Entity("bhtnHoSo", { schema: "dbo" })
export class BhtnHoSo {
  @Column("uniqueidentifier", { primary: true, name: "ID" })
  id: string;

  @Column("int", { name: "Mahoso", nullable: true })
  mahoso: number | null;

  @Column("varchar", { name: "CMTND", nullable: true, length: 16 })
  cmtnd: string | null;

  @Column("datetime", { name: "NgayNopHS", default: () => "getdate()" })
  ngayNopHs: Date;

  @Column("datetime", { name: "NgayhenKQ", nullable: true })
  ngayhenKq: Date | null;

  @Column("varchar", { name: "Sophieuhen", nullable: true, length: 30 })
  sophieuhen: string | null;

  @Column("uniqueidentifier", { name: "IdNopHS", nullable: true })
  idNopHs: string | null;

  @Column("int", { name: "IdNoiNopHS", nullable: true })
  idNoiNopHs: number | null;

  @Column("bigint", { name: "IdDoanhNghiep" })
  idDoanhNghiep: string;

  @Column("bigint", { name: "IdUngvien" })
  idUngvien: string;

  @Column("bit", { name: "IsQDTCTN", nullable: true, default: () => "(0)" })
  isQdtctn: boolean | null;

  @Column("uniqueidentifier", { name: "IdQDTCTN", nullable: true })
  idQdtctn: string | null;

  @Column("int", { name: "SoQDTCTN", nullable: true })
  soQdtctn: number | null;

  @Column("datetime", {
    name: "NgayTCTN",
    nullable: true,
    default: () => "getdate()",
  })
  ngayTctn: Date | null;

  @Column("bit", { name: "IsGTVL", nullable: true, default: () => "(0)" })
  isGtvl: boolean | null;

  @Column("uniqueidentifier", { name: "IdGTVL", nullable: true })
  idGtvl: string | null;

  @Column("datetime", {
    name: "NgayGTVL",
    nullable: true,
    default: () => "getdate()",
  })
  ngayGtvl: Date | null;

  @Column("bit", { name: "IsHocnghe", nullable: true, default: () => "(0)" })
  isHocnghe: boolean | null;

  @Column("uniqueidentifier", { name: "IdQDHocnghe", nullable: true })
  idQdHocnghe: string | null;

  @Column("int", { name: "SoQDHocnghe", nullable: true })
  soQdHocnghe: number | null;

  @Column("datetime", {
    name: "NgayQDHocnghe",
    nullable: true,
    default: () => "getdate()",
  })
  ngayQdHocnghe: Date | null;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;

  @Column("bit", { name: "IsDuocHuong", nullable: true, default: () => "(0)" })
  isDuocHuong: boolean | null;

  @Column("bit", { name: "IsMotLan", nullable: true, default: () => "(0)" })
  isMotLan: boolean | null;

  @Column("bit", { name: "IsChamDut", nullable: true, default: () => "(0)" })
  isChamDut: boolean | null;

  @Column("bit", { name: "IsTamDung", nullable: true, default: () => "(0)" })
  isTamDung: boolean | null;

  @Column("bit", { name: "IsHuyHuong", nullable: true, default: () => "(0)" })
  isHuyHuong: boolean | null;

  @Column("bit", { name: "IsBaoLuu", nullable: true, default: () => "(0)" })
  isBaoLuu: boolean | null;

  @Column("bit", { name: "IsThuHoi", nullable: true, default: () => "(0)" })
  isThuHoi: boolean | null;

  @Column("bit", {
    name: "IsKhongDuDieuKien",
    nullable: true,
    default: () => "(0)",
  })
  isKhongDuDieuKien: boolean | null;

  @Column("bit", {
    name: "IsChuyenHuongDi",
    nullable: true,
    default: () => "(0)",
  })
  isChuyenHuongDi: boolean | null;

  @Column("bit", {
    name: "IsChuyenHuongDen",
    nullable: true,
    default: () => "(0)",
  })
  isChuyenHuongDen: boolean | null;

  @Column("bit", { name: "IsConvert", nullable: true, default: () => "(0)" })
  isConvert: boolean | null;

  @Column("bit", { name: "IsDanghuong", nullable: true })
  isDanghuong: boolean | null;

  @Column("uniqueidentifier", { name: "ID_VeTinh", nullable: true })
  idVeTinh: string | null;

  @Column("int", { name: "PortalID", nullable: true })
  portalId: number | null;

  @Column("datetime", { name: "CreatedDate", default: () => "getdate()" })
  createdDate: Date;

  @Column("varchar", {
    name: "CreatedBy",
    length: 50,
    default: () => "'system'",
  })
  createdBy: string;

  @Column("datetime", { name: "ModifiredDate", default: () => "getdate()" })
  modifiredDate: Date;

  @Column("varchar", {
    name: "ModifiredBy",
    length: 50,
    default: () => "'system'",
  })
  modifiredBy: string;
}
