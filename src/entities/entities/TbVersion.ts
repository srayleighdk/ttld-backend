import { Column, Entity, Index } from "typeorm";

@Index("PK_tbVersion", ["id"], { unique: true })
@Entity("tbVersion", { schema: "dbo" })
export class TbVersion {
  @Column("int", { primary: true, name: "Id" })
  id: number;

  @Column("nvarchar", { name: "Version", nullable: true, length: 50 })
  version: string | null;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;
}
