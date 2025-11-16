import { Column, Entity, Index } from "typeorm";

@Index("PK_tblDNTieubieu", ["idDoanhNghiep"], { unique: true })
@Entity("tblDNTieubieu", { schema: "dbo" })
export class TblDnTieubieu {
  @Column("bigint", { primary: true, name: "IdDoanhNghiep" })
  idDoanhNghiep: string;

  @Column("varchar", { name: "MaDN", length: 20 })
  maDn: string;

  @Column("nvarchar", { name: "TenDN", nullable: true, length: 255 })
  tenDn: string | null;

  @Column("nvarchar", { name: "Tieude", nullable: true, length: 255 })
  tieude: string | null;

  @Column("nvarchar", { name: "ImageLogo", nullable: true, length: 255 })
  imageLogo: string | null;

  @Column("nvarchar", { name: "ImagePath", nullable: true, length: 255 })
  imagePath: string | null;

  @Column("nvarchar", { name: "NoteImage", nullable: true, length: 255 })
  noteImage: string | null;

  @Column("nvarchar", { name: "NoidungPR", nullable: true })
  noidungPr: string | null;

  @Column("int", { name: "DisplayOrder", default: () => "(0)" })
  displayOrder: number;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;

  @Column("bit", { name: "isDuyet", default: () => "(0)" })
  isDuyet: boolean;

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
