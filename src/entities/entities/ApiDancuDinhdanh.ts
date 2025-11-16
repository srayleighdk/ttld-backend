import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("PK_ApiDancuDinhdanh", ["id"], { unique: true })
@Entity("ApiDancuDinhdanh", { schema: "dbo" })
export class ApiDancuDinhdanh {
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

  @Column("varchar", { name: "SoDinhDanh", length: 16 })
  soDinhDanh: string;

  @Column("varchar", { name: "SoCMND", length: 12 })
  soCmnd: string;

  @Column("nvarchar", { name: "HoVaTen", length: 255 })
  hoVaTen: string;

  @Column("varchar", { name: "SoDinhDanhChuHo", nullable: true, length: 16 })
  soDinhDanhChuHo: string | null;

  @Column("nvarchar", { name: "Ghichu", length: 255 })
  ghichu: string;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;
}
