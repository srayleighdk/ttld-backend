import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("PK_tblDmNganhang", ["id"], { unique: true })
@Entity("tblDmNganhang", { schema: "dbo" })
export class TblDmNganhang {
  @PrimaryGeneratedColumn({ type: "int", name: "Id" })
  id: number;

  @Column("nvarchar", { name: "Name", nullable: true, length: 1000 })
  name: string | null;

  @Column("nvarchar", { name: "Code", nullable: true, length: 255 })
  code: string | null;

  @Column("int", { name: "Order", nullable: true })
  order: number | null;

  @Column("bit", { name: "Status", nullable: true })
  status: boolean | null;

  @Column("int", { name: "PortalID", nullable: true })
  portalId: number | null;

  @Column("datetime", { name: "Updated", nullable: true })
  updated: Date | null;

  @Column("bit", { name: "IsDeleted", nullable: true })
  isDeleted: boolean | null;

  @Column("int", { name: "Old_Id", nullable: true })
  oldId: number | null;
}
