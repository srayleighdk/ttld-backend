import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { TbSlideGroup } from "./TbSlideGroup";
import { TblNhaTuyenDung } from "./TblNhaTuyenDung";

@Index("PK_tbSlideNTD", ["idSlide"], { unique: true })
@Entity("tbSlideNTD", { schema: "dbo" })
export class TbSlideNtd {
  @PrimaryGeneratedColumn({ type: "bigint", name: "IdSlide" })
  idSlide: string;

  @Column("nvarchar", { name: "Title", length: 255 })
  title: string;

  @Column("varchar", { name: "ImagePath", length: 255 })
  imagePath: string;

  @Column("bit", { name: "ShowExpand", default: () => "(0)" })
  showExpand: boolean;

  @Column("nvarchar", { name: "Tomtatnoidung", nullable: true })
  tomtatnoidung: string | null;

  @Column("nvarchar", { name: "Description", nullable: true })
  description: string | null;

  @Column("varchar", { name: "LinkExpand", nullable: true, length: 255 })
  linkExpand: string | null;

  @Column("nvarchar", { name: "LinkTitle", nullable: true, length: 255 })
  linkTitle: string | null;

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

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;

  @Column("bit", { name: "isTop", default: () => "(0)" })
  isTop: boolean;

  @ManyToOne(() => TbSlideGroup, (tbSlideGroup) => tbSlideGroup.tbSlideNtds, {
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "IdSlideGroup", referencedColumnName: "idSlideGroup" }])
  idSlideGroup: TbSlideGroup;

  @ManyToOne(
    () => TblNhaTuyenDung,
    (tblNhaTuyenDung) => tblNhaTuyenDung.tbSlideNtds,
    { onDelete: "CASCADE", onUpdate: "CASCADE" }
  )
  @JoinColumn([
    { name: "IdDoanhNghiep", referencedColumnName: "idDoanhNghiep" },
  ])
  idDoanhNghiep: TblNhaTuyenDung;
}
