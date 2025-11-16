import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("PK_ttldMau03LDNN", ["idphieu"], { unique: true })
@Entity("ttldMau03LDNN", { schema: "dbo" })
export class TtldMau03Ldnn {
  @PrimaryGeneratedColumn({ type: "bigint", name: "Idphieu" })
  idphieu: string;

  @Column("varchar", { name: "Maphieu", length: 20 })
  maphieu: string;

  @Column("datetime", { name: "Ngaylap", default: () => "getdate()" })
  ngaylap: Date;

  @Column("varchar", { name: "Matinh", length: 2 })
  matinh: string;

  @Column("bigint", { name: "Iduv" })
  iduv: string;

  @Column("nvarchar", { name: "Hoten", length: 255 })
  hoten: string;

  @Column("int", { name: "IdGioitinh" })
  idGioitinh: number;

  @Column("datetime", { name: "Ngaysinh", default: () => "getdate()" })
  ngaysinh: Date;

  @Column("int", { name: "idQuocgia" })
  idQuocgia: number;

  @Column("varchar", { name: "SoHochieu", nullable: true, length: 20 })
  soHochieu: string | null;

  @Column("datetime", {
    name: "Ngaycap",
    nullable: true,
    default: () => "getdate()",
  })
  ngaycap: Date | null;

  @Column("varchar", { name: "IdBacHoc", length: 4 })
  idBacHoc: string;

  @Column("bit", { name: "Chungchi", nullable: true })
  chungchi: boolean | null;

  @Column("bit", { name: "Daihoc", nullable: true })
  daihoc: boolean | null;

  @Column("bit", { name: "Thacsi", nullable: true })
  thacsi: boolean | null;

  @Column("bit", { name: "Tiensi", nullable: true })
  tiensi: boolean | null;

  @Column("bit", { name: "ChungchiHN", nullable: true })
  chungchiHn: boolean | null;

  @Column("varchar", { name: "IdChuyenmonC2", length: 2 })
  idChuyenmonC2: string;

  @Column("varchar", { name: "Sogiayphep", nullable: true, length: 20 })
  sogiayphep: string | null;

  @Column("datetime", {
    name: "Ngaycapphep",
    nullable: true,
    default: () => "getdate()",
  })
  ngaycapphep: Date | null;

  @Column("nvarchar", { name: "Tentochuc", nullable: true, length: 255 })
  tentochuc: string | null;

  @Column("varchar", { name: "MasoDN", nullable: true, length: 20 })
  masoDn: string | null;

  @Column("nvarchar", { name: "Diachi", nullable: true, length: 255 })
  diachi: string | null;

  @Column("varchar", { name: "IdLHDN", nullable: true, length: 3 })
  idLhdn: string | null;

  @Column("int", { name: "IdChucdanh" })
  idChucdanh: number;

  @Column("bit", { name: "chkNhaquanly", nullable: true })
  chkNhaquanly: boolean | null;

  @Column("bit", { name: "chkGiamdoc", nullable: true })
  chkGiamdoc: boolean | null;

  @Column("bit", { name: "chkChuyengia", nullable: true })
  chkChuyengia: boolean | null;

  @Column("bit", { name: "chkLaodong", nullable: true })
  chkLaodong: boolean | null;

  @Column("int", { name: "IdNghecongviec" })
  idNghecongviec: number;

  @Column("varchar", { name: "IdHinhthuclamviec", nullable: true, length: 2 })
  idHinhthuclamviec: string | null;

  @Column("bit", { name: "chkThuchienHDLD", nullable: true })
  chkThuchienHdld: boolean | null;

  @Column("bit", { name: "chkChuyenNBDN", nullable: true })
  chkChuyenNbdn: boolean | null;

  @Column("bit", { name: "chkThoathuanHD", nullable: true })
  chkThoathuanHd: boolean | null;

  @Column("bit", { name: "chkPhichinhphu", nullable: true })
  chkPhichinhphu: boolean | null;

  @Column("bit", { name: "chkQuanlydieuhanh", nullable: true })
  chkQuanlydieuhanh: boolean | null;

  @Column("bit", { name: "chkThuchiengoithau", nullable: true })
  chkThuchiengoithau: boolean | null;

  @Column("bit", { name: "chkHinhthucKhac", nullable: true })
  chkHinhthucKhac: boolean | null;

  @Column("datetime", {
    name: "Thoigiantungay",
    nullable: true,
    default: () => "getdate()",
  })
  thoigiantungay: Date | null;

  @Column("datetime", {
    name: "Thoigiandenngay",
    nullable: true,
    default: () => "getdate()",
  })
  thoigiandenngay: Date | null;

  @Column("nvarchar", { name: "Nguoithuthap", nullable: true, length: 50 })
  nguoithuthap: string | null;

  @Column("nvarchar", { name: "Nguoicungcaptin", nullable: true, length: 255 })
  nguoicungcaptin: string | null;

  @Column("varchar", { name: "Dienthoai", nullable: true, length: 30 })
  dienthoai: string | null;

  @Column("nvarchar", { name: "Email", nullable: true, length: 255 })
  email: string | null;

  @Column("nvarchar", { name: "Ghichu", nullable: true, length: 255 })
  ghichu: string | null;

  @Column("int", { name: "DisplayOrder", default: () => "(0)" })
  displayOrder: number;

  @Column("datetime", { name: "CreatedDate", default: () => "getdate()" })
  createdDate: Date;

  @Column("varchar", { name: "CreatedBy", nullable: true, length: 50 })
  createdBy: string | null;

  @Column("datetime", { name: "ModifiredDate", default: () => "getdate()" })
  modifiredDate: Date;

  @Column("nvarchar", { name: "ModifiredBy", nullable: true, length: 50 })
  modifiredBy: string | null;

  @Column("bigint", { name: "IdDoanhnghiep", nullable: true })
  idDoanhnghiep: string | null;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;

  @Column("int", { name: "IdTinhMoi", default: () => "(0)" })
  idTinhMoi: number;
}
