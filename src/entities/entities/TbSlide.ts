import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { TbSlideGroup } from "./TbSlideGroup";

@Index("PK_tbSlide", ["idSlide"], { unique: true })
@Entity("tbSlide", { schema: "dbo" })
export class TbSlide {
  @PrimaryGeneratedColumn({ type: "bigint", name: "IdSlide" })
  idSlide: string;

  @Column("nvarchar", { name: "Title", nullable: true, length: 255 })
  title: string | null;

  @Column("nvarchar", { name: "ImagePath", nullable: true, length: 255 })
  imagePath: string | null;

  @Column("bit", { name: "ShowExpand", default: () => "(0)" })
  showExpand: boolean;

  @Column("nvarchar", { name: "Tomtatnoidung", nullable: true, length: 500 })
  tomtatnoidung: string | null;

  @Column("nvarchar", { name: "Description", nullable: true })
  description: string | null;

  @Column("nvarchar", { name: "LinkExpand", nullable: true, length: 255 })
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

  @ManyToOne(() => TbSlideGroup, (tbSlideGroup) => tbSlideGroup.tbSlides)
  @JoinColumn([{ name: "IdSlideGroup", referencedColumnName: "idSlideGroup" }])
  idSlideGroup: TbSlideGroup;
}
