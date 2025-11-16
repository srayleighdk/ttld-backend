import { Column, Entity, Index } from "typeorm";

@Index("PK_tbViewPatial", ["idView"], { unique: true })
@Entity("tbViewPatial", { schema: "dbo" })
export class TbViewPatial {
  @Column("varchar", { primary: true, name: "IdView", length: 50 })
  idView: string;

  @Column("nvarchar", { name: "ViewName", nullable: true, length: 255 })
  viewName: string | null;

  @Column("int", { name: "Viewcount", default: () => "(0)" })
  viewcount: number;

  @Column("int", { name: "DisplayOrder", default: () => "(0)" })
  displayOrder: number;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;
}
