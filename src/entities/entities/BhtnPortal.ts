import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("PK_bhtnPortal", ["id"], { unique: true })
@Entity("bhtnPortal", { schema: "dbo" })
export class BhtnPortal {
  @PrimaryGeneratedColumn({ type: "int", name: "Id" })
  id: number;

  @Column("varchar", { name: "Matinh", nullable: true, length: 2 })
  matinh: string | null;

  @Column("nvarchar", {
    name: "ConnectionString",
    nullable: true,
    length: 2000,
  })
  connectionString: string | null;

  @Column("int", { name: "PortalId", nullable: true })
  portalId: number | null;

  @Column("int", { name: "Orders", nullable: true })
  orders: number | null;

  @Column("bit", { name: "Status", nullable: true })
  status: boolean | null;

  @Column("bit", { name: "IsDeleted", nullable: true })
  isDeleted: boolean | null;

  @Column("nvarchar", { name: "Kholuutru", nullable: true, length: 2000 })
  kholuutru: string | null;
}
