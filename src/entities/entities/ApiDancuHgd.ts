import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("PK_ApiDancuHGD", ["id"], { unique: true })
@Entity("ApiDancuHGD", { schema: "dbo" })
export class ApiDancuHgd {
  @PrimaryGeneratedColumn({ type: "bigint", name: "Id" })
  id: string;

  @Column("int", { name: "DisplayOrder" })
  displayOrder: number;

  @Column("varchar", { name: "MaYeuCau", length: 40 })
  maYeuCau: string;

  @Column("varchar", { name: "MaDichVu", length: 20, default: () => "'033'" })
  maDichVu: string;

  @Column("varchar", { name: "MaCanBo", length: 20 })
  maCanBo: string;

  @Column("varchar", { name: "SoDinhDanhChuHo", length: 16 })
  soDinhDanhChuHo: string;

  @Column("datetime", { name: "NgaySinhChuHo" })
  ngaySinhChuHo: Date;

  @Column("nvarchar", { name: "HoVaTenChuHo", length: 255 })
  hoVaTenChuHo: string;

  @Column("varchar", { name: "LstThanhVien", length: 500 })
  lstThanhVien: string;

  @Column("nvarchar", { name: "Ghichu", length: 255 })
  ghichu: string;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;
}
