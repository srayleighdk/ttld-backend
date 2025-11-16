import { Column, Entity, Index } from "typeorm";

@Index("PK_ttldDmPhuongphap", ["id"], { unique: true })
@Entity("ttldDmPhuongphap", { schema: "dbo" })
export class TtldDmPhuongphap {
  @Column("int", { primary: true, name: "Id" })
  id: number;

  @Column("nvarchar", { name: "Ten", nullable: true, length: 50 })
  ten: string | null;

  @Column("bit", { name: "Status", nullable: true })
  status: boolean | null;
}
