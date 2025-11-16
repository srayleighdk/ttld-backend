import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("PK_dbo.EdmMetadata", ["id"], { unique: true })
@Entity("EdmMetadata", { schema: "dbo" })
export class EdmMetadata {
  @PrimaryGeneratedColumn({ type: "int", name: "Id" })
  id: number;

  @Column("nvarchar", { name: "ModelHash", nullable: true })
  modelHash: string | null;
}
