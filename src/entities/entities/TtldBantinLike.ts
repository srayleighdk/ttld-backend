import { Column, Entity, Index } from "typeorm";

@Index("PK_ttldBantinLike", ["idBantin"], { unique: true })
@Entity("ttldBantinLike", { schema: "dbo" })
export class TtldBantinLike {
  @Column("bigint", { primary: true, name: "IdBantin" })
  idBantin: string;

  @Column("varchar", { name: "FileUpload", nullable: true, length: 50 })
  fileUpload: string | null;

  @Column("int", { name: "Viewcount", default: () => "(0)" })
  viewcount: number;

  @Column("int", { name: "Likecount", default: () => "(0)" })
  likecount: number;

  @Column("int", { name: "Lovecount", default: () => "(0)" })
  lovecount: number;
}
