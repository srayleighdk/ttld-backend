import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("PK__sqlmapou__3213E83F8AEE4766", ["id"], { unique: true })
@Entity("sqlmapoutput", { schema: "dbo" })
export class Sqlmapoutput {
  @PrimaryGeneratedColumn({ type: "int", name: "id" })
  id: number;

  @Column("nvarchar", { name: "data", nullable: true, length: 4000 })
  data: string | null;
}
