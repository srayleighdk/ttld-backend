import { Column, Entity, Index } from "typeorm";

@Index("PK_tblDonVayvon", ["idphieu"], { unique: true })
@Entity("tblDonVayvon", { schema: "dbo" })
export class TblDonVayvon {
  @Column("bigint", { primary: true, name: "Idphieu" })
  idphieu: string;

  @Column("datetime", { name: "Ngay", default: () => "getdate()" })
  ngay: Date;

  @Column("bigint", { name: "IdUngvien", nullable: true })
  idUngvien: string | null;

  @Column("nvarchar", { name: "Hoten", nullable: true, length: 50 })
  hoten: string | null;

  @Column("datetime", { name: "Ngaysinh", nullable: true })
  ngaysinh: Date | null;

  @Column("int", { name: "IdGioitinh", nullable: true })
  idGioitinh: number | null;

  @Column("varchar", { name: "SoCMND", nullable: true, length: 16 })
  soCmnd: string | null;

  @Column("datetime", { name: "Ngaycap", nullable: true })
  ngaycap: Date | null;

  @Column("nvarchar", { name: "Noicap", nullable: true, length: 255 })
  noicap: string | null;

  @Column("varchar", { name: "Matinh", nullable: true, length: 2 })
  matinh: string | null;

  @Column("varchar", { name: "Mahuyen", nullable: true, length: 5 })
  mahuyen: string | null;

  @Column("varchar", { name: "Maxa", nullable: true, length: 8 })
  maxa: string | null;

  @Column("nvarchar", { name: "Thonpho", nullable: true, length: 50 })
  thonpho: string | null;

  @Column("nvarchar", { name: "Diachi", nullable: true, length: 255 })
  diachi: string | null;

  @Column("varchar", { name: "Dienthoai", nullable: true, length: 30 })
  dienthoai: string | null;

  @Column("nvarchar", { name: "Email", nullable: true, length: 255 })
  email: string | null;

  @Column("int", { name: "IdDoituongCS", nullable: true })
  idDoituongCs: number | null;

  @Column("nvarchar", { name: "Tenduanvay", nullable: true, length: 255 })
  tenduanvay: string | null;

  @Column("nvarchar", { name: "Noithuchien", nullable: true, length: 255 })
  noithuchien: string | null;

  @Column("nvarchar", { name: "Noidung", nullable: true, length: 1024 })
  noidung: string | null;

  @Column("int", { name: "TongsoLD", nullable: true })
  tongsoLd: number | null;

  @Column("int", { name: "SoLaodongNu", nullable: true })
  soLaodongNu: number | null;

  @Column("int", { name: "SoKhuyetTat", nullable: true })
  soKhuyetTat: number | null;

  @Column("int", { name: "SoLDDTTS", nullable: true })
  soLddtts: number | null;

  @Column("numeric", {
    name: "TongsoVon",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  tongsoVon: number | null;

  @Column("numeric", {
    name: "Vontuco",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  vontuco: number | null;

  @Column("numeric", {
    name: "VonDNVay",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  vonDnVay: number | null;

  @Column("nvarchar", { name: "Mucdichvay", nullable: true, length: 255 })
  mucdichvay: string | null;

  @Column("int", { name: "Thoihanvay", nullable: true })
  thoihanvay: number | null;

  @Column("numeric", {
    name: "Sotientragoc",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  sotientragoc: number | null;

  @Column("numeric", {
    name: "Sotientralai",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  sotientralai: number | null;

  @Column("nvarchar", { name: "Noinhan", nullable: true, length: 255 })
  noinhan: string | null;

  @Column("bit", { name: "isDuyetcapxa", nullable: true })
  isDuyetcapxa: boolean | null;

  @Column("datetime", {
    name: "Ngayduyet",
    nullable: true,
    default: () => "getdate()",
  })
  ngayduyet: Date | null;

  @Column("nvarchar", { name: "NguoiDuyet", nullable: true, length: 50 })
  nguoiDuyet: string | null;

  @Column("nvarchar", { name: "Chucdanh", nullable: true, length: 50 })
  chucdanh: string | null;

  @Column("bit", { name: "isDuyetvay", nullable: true })
  isDuyetvay: boolean | null;

  @Column("datetime", { name: "Ngayduyetvay", nullable: true })
  ngayduyetvay: Date | null;

  @Column("numeric", {
    name: "SotienDuyetvay",
    nullable: true,
    precision: 18,
    scale: 0,
  })
  sotienDuyetvay: number | null;

  @Column("nvarchar", { name: "TenBank", nullable: true, length: 255 })
  tenBank: string | null;

  @Column("nvarchar", { name: "DiachiBank", nullable: true, length: 255 })
  diachiBank: string | null;

  @Column("nvarchar", { name: "Ghichu", nullable: true, length: 500 })
  ghichu: string | null;

  @Column("nvarchar", {
    name: "CreateBy",
    length: 50,
    default: () => "N'system'",
  })
  createBy: string;

  @Column("datetime", { name: "CreateDate", default: () => "getdate()" })
  createDate: Date;

  @Column("nvarchar", {
    name: "ModifyBy",
    length: 50,
    default: () => "N'system'",
  })
  modifyBy: string;

  @Column("datetime", { name: "ModifyDate", default: () => "getdate()" })
  modifyDate: Date;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;
}
