import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("PK_ApiDancuInfo", ["id"], { unique: true })
@Entity("ApiDancuInfo", { schema: "dbo" })
export class ApiDancuInfo {
  @PrimaryGeneratedColumn({ type: "bigint", name: "Id" })
  id: string;

  @Column("int", { name: "DisplayOrder" })
  displayOrder: number;

  @Column("varchar", { name: "MaYeuCau", length: 40 })
  maYeuCau: string;

  @Column("varchar", { name: "MaDVC", length: 20 })
  maDvc: string;

  @Column("varchar", { name: "MaTichHop", length: 20 })
  maTichHop: string;

  @Column("varchar", { name: "MaCanBo", length: 20 })
  maCanBo: string;

  @Column("varchar", { name: "SoDinhDanh", length: 16 })
  soDinhDanh: string;

  @Column("varchar", { name: "SoCMND", length: 12 })
  soCmnd: string;

  @Column("nvarchar", { name: "HoVaTen", length: 255 })
  hoVaTen: string;

  @Column("datetime", { name: "NgayThangNamSinh" })
  ngayThangNamSinh: Date;

  @Column("int", { name: "Nam" })
  nam: number;

  @Column("nvarchar", { name: "Ghichu", length: 255 })
  ghichu: string;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;
}
