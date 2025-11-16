import { Column, Entity, Index } from "typeorm";

@Index("PK_tbVideo", ["idVideo"], { unique: true })
@Entity("tbVideo", { schema: "dbo" })
export class TbVideo {
  @Column("int", { primary: true, name: "IdVideo" })
  idVideo: number;

  @Column("nvarchar", { name: "VideoName", nullable: true, length: 50 })
  videoName: string | null;

  @Column("nvarchar", { name: "VideoPath", nullable: true, length: 500 })
  videoPath: string | null;

  @Column("nvarchar", { name: "SlidePath", nullable: true, length: 500 })
  slidePath: string | null;

  @Column("nvarchar", { name: "VideoNote", nullable: true, length: 255 })
  videoNote: string | null;

  @Column("int", { name: "DisplayOrder", default: () => "(0)" })
  displayOrder: number;

  @Column("bit", { name: "Activate", default: () => "(0)" })
  activate: boolean;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;
}
