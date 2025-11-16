import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("PK_ApiDancuShared", ["id"], { unique: true })
@Entity("ApiDancuShared", { schema: "dbo" })
export class ApiDancuShared {
  @PrimaryGeneratedColumn({ type: "bigint", name: "Id" })
  id: string;

  @Column("int", { name: "DisplayOrder" })
  displayOrder: number;

  @Column("varchar", { name: "SoDinhDanh", length: 16 })
  soDinhDanh: string;

  @Column("varchar", { name: "SoCMND", length: 12 })
  soCmnd: string;

  @Column("nvarchar", { name: "Ho", length: 100 })
  ho: string;

  @Column("nvarchar", { name: "Chudem", length: 100 })
  chudem: string;

  @Column("nvarchar", { name: "Ten", length: 100 })
  ten: string;

  @Column("int", { name: "GioiTinh" })
  gioiTinh: number;

  @Column("varchar", { name: "DanToc", length: 2 })
  danToc: string;

  @Column("varchar", { name: "TonGiao", length: 2 })
  tonGiao: string;

  @Column("int", { name: "TinhTrangHonNhan" })
  tinhTrangHonNhan: number;

  @Column("varchar", { name: "NhomMau", length: 2 })
  nhomMau: string;

  @Column("datetime", { name: "NgayThangNamSinh" })
  ngayThangNamSinh: Date;

  @Column("varchar", { name: "MaTinhThanh", length: 2 })
  maTinhThanh: string;

  @Column("varchar", { name: "MaQuanHuyen", length: 3 })
  maQuanHuyen: string;

  @Column("varchar", { name: "MaPhuongXa", length: 5 })
  maPhuongXa: string;

  @Column("nvarchar", { name: "ChiTiet", length: 255 })
  chiTiet: string;

  @Column("varchar", { name: "QuocGia", length: 2 })
  quocGia: string;

  @Column("nvarchar", { name: "NoiDangKyKhaiSinh", length: 500 })
  noiDangKyKhaiSinh: string;

  @Column("varchar", { name: "QuocTich", length: 2 })
  quocTich: string;

  @Column("varchar", { name: "MaTinhQQ", length: 2 })
  maTinhQq: string;

  @Column("varchar", { name: "MaHuyenQQ", length: 3 })
  maHuyenQq: string;

  @Column("varchar", { name: "MaXaQQ", length: 5 })
  maXaQq: string;

  @Column("nvarchar", { name: "ChiTietQQ", length: 255 })
  chiTietQq: string;

  @Column("varchar", { name: "QuocGiaQQ", length: 2 })
  quocGiaQq: string;

  @Column("nvarchar", { name: "QueQuan", length: 500 })
  queQuan: string;

  @Column("varchar", { name: "MaTinhTT", length: 2 })
  maTinhTt: string;

  @Column("varchar", { name: "MaHuyenTT", length: 3 })
  maHuyenTt: string;

  @Column("varchar", { name: "MaXaTT", length: 5 })
  maXaTt: string;

  @Column("nvarchar", { name: "ChiTietTT", length: 255 })
  chiTietTt: string;

  @Column("varchar", { name: "QuocGiaTT", length: 2 })
  quocGiaTt: string;

  @Column("nvarchar", { name: "ThuongTru", length: 500 })
  thuongTru: string;

  @Column("varchar", { name: "MaTinhHT", length: 2 })
  maTinhHt: string;

  @Column("varchar", { name: "MaHuyenHT", length: 3 })
  maHuyenHt: string;

  @Column("varchar", { name: "MaXaHT", length: 5 })
  maXaHt: string;

  @Column("nvarchar", { name: "ChiTietHT", length: 255 })
  chiTietHt: string;

  @Column("varchar", { name: "QuocGiaHT", length: 2 })
  quocGiaHt: string;

  @Column("nvarchar", { name: "NoiOHienTai", length: 500 })
  noiOHienTai: string;

  @Column("nvarchar", { name: "HoVaTenCha", length: 255 })
  hoVaTenCha: string;

  @Column("varchar", { name: "QuocTichCha", length: 2 })
  quocTichCha: string;

  @Column("varchar", { name: "SoDinhDanhCha", length: 16 })
  soDinhDanhCha: string;

  @Column("varchar", { name: "SoCMNDCha", length: 12 })
  soCmndCha: string;

  @Column("nvarchar", { name: "HoVaTenMe", length: 255 })
  hoVaTenMe: string;

  @Column("varchar", { name: "QuocTichMe", length: 2 })
  quocTichMe: string;

  @Column("varchar", { name: "SoDinhDanhMe", length: 16 })
  soDinhDanhMe: string;

  @Column("varchar", { name: "SoCMNDMe", length: 12 })
  soCmndMe: string;

  @Column("nvarchar", { name: "HoVaTenVC", length: 255 })
  hoVaTenVc: string;

  @Column("varchar", { name: "QuocTichVC", length: 2 })
  quocTichVc: string;

  @Column("varchar", { name: "SoDinhDanhVC", length: 16 })
  soDinhDanhVc: string;

  @Column("varchar", { name: "SoCMNDVC", length: 12 })
  soCmndvc: string;

  @Column("nvarchar", { name: "HoVaTenDaiDien", length: 255 })
  hoVaTenDaiDien: string;

  @Column("varchar", { name: "QuocTichDaiDien", length: 2 })
  quocTichDaiDien: string;

  @Column("varchar", { name: "SoDinhDanhDaiDien", length: 16 })
  soDinhDanhDaiDien: string;

  @Column("varchar", { name: "SoCMNDDaiDien", length: 12 })
  soCmndDaiDien: string;

  @Column("varchar", { name: "QuanHeChuho", length: 2 })
  quanHeChuho: string;

  @Column("varchar", { name: "SoDinhDanhChuho", length: 16 })
  soDinhDanhChuho: string;

  @Column("varchar", { name: "SoCMNDChuho", length: 12 })
  soCmndChuho: string;

  @Column("nvarchar", { name: "HoVaTenChuho", length: 255 })
  hoVaTenChuho: string;

  @Column("nvarchar", { name: "SoSoHoKhau", length: 50 })
  soSoHoKhau: string;

  @Column("nvarchar", { name: "Ghichu", length: 255 })
  ghichu: string;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;

  @Column("nvarchar", { name: "HoVaTen", length: 302 })
  hoVaTen: string;
}
