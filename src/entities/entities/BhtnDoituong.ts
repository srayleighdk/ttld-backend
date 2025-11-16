import { Column, Entity, Index } from "typeorm";

@Index("PK_bhtnDoituong", ["id"], { unique: true })
@Entity("bhtnDoituong", { schema: "dbo" })
export class BhtnDoituong {
  @Column("int", { primary: true, name: "Id" })
  id: number;

  @Column("nvarchar", { name: "Ten", nullable: true, length: 255 })
  ten: string | null;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;
}
