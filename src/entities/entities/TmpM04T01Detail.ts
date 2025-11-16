import { Column, Entity, Index } from "typeorm";

@Index("PK_tmpM04T01Detail", ["id"], { unique: true })
@Entity("tmpM04T01Detail", { schema: "dbo" })
export class TmpM04T01Detail {
  @Column("int", { primary: true, name: "Id" })
  id: number;

  @Column("int", { name: "GroupLevel", nullable: true })
  groupLevel: number | null;

  @Column("nvarchar", { name: "ThutuLama", nullable: true, length: 10 })
  thutuLama: string | null;

  @Column("nvarchar", { name: "Chitieu", nullable: true, length: 255 })
  chitieu: string | null;

  @Column("nvarchar", { name: "Donvitinh", nullable: true, length: 50 })
  donvitinh: string | null;

  @Column("bit", { name: "isHeader", nullable: true })
  isHeader: boolean | null;

  @Column("bit", { name: "isItalic", nullable: true })
  isItalic: boolean | null;

  @Column("bit", { name: "Status", nullable: true })
  status: boolean | null;
}
