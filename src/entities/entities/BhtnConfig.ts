import { Column, Entity, Index } from "typeorm";

@Index("PK_bhtnConfig", ["portalId"], { unique: true })
@Entity("bhtnConfig", { schema: "dbo" })
export class BhtnConfig {
  @Column("int", { primary: true, name: "PortalId" })
  portalId: number;

  @Column("int", { name: "Trungtamquanlyso" })
  trungtamquanlyso: number;

  @Column("bit", { name: "NhanQuaATM" })
  nhanQuaAtm: boolean;

  @Column("varchar", {
    name: "QuanLyNoiKhamChuaBenh",
    nullable: true,
    length: 5,
  })
  quanLyNoiKhamChuaBenh: string | null;

  @Column("bit", { name: "QuanLyNgayNghi", nullable: true })
  quanLyNgayNghi: boolean | null;

  @Column("bit", { name: "NhapHoSoNhanh", nullable: true })
  nhapHoSoNhanh: boolean | null;

  @Column("bit", { name: "SuDungMaVach", nullable: true })
  suDungMaVach: boolean | null;

  @Column("int", { name: "IdHuongluonghuu" })
  idHuongluonghuu: number;

  @Column("int", { name: "Ngayhentra" })
  ngayhentra: number;

  @Column("int", { name: "Ngayhentra2" })
  ngayhentra2: number;

  @Column("int", { name: "Ngayhentra3" })
  ngayhentra3: number;

  @Column("int", { name: "Ngayhentra_dvc" })
  ngayhentraDvc: number;

  @Column("int", { name: "Ngayhentra_hocnghe" })
  ngayhentraHocnghe: number;

  @Column("int", { name: "Ngaytinhhuong" })
  ngaytinhhuong: number;

  @Column("int", { name: "Ngaykyquyetdinh" })
  ngaykyquyetdinh: number;

  @Column("bit", { name: "IsStandard", nullable: true })
  isStandard: boolean | null;

  @Column("nvarchar", { name: "Noinhantien", nullable: true, length: 50 })
  noinhantien: string | null;

  @Column("nvarchar", { name: "TenTrungTam", nullable: true, length: 255 })
  tenTrungTam: string | null;
}
