import { Column, Entity, Index } from "typeorm";

@Index("PK_bhtnTrangthai", ["id"], { unique: true })
@Entity("bhtnTrangthai", { schema: "dbo" })
export class BhtnTrangthai {
  @Column("int", { primary: true, name: "ID" })
  id: number;

  @Column("nvarchar", { name: "Name", nullable: true, length: 255 })
  name: string | null;

  @Column("nvarchar", { name: "Code", nullable: true, length: 50 })
  code: string | null;

  @Column("int", { name: "Order", nullable: true })
  order: number | null;

  @Column("int", { name: "status", nullable: true })
  status: number | null;

  @Column("int", { name: "PortalID", nullable: true })
  portalId: number | null;

  @Column("int", { name: "Rule_Tiepnhan", nullable: true })
  ruleTiepnhan: number | null;

  @Column("int", { name: "Rule_Tinhhuong", nullable: true })
  ruleTinhhuong: number | null;

  @Column("int", { name: "Rule_Thamdinh", nullable: true })
  ruleThamdinh: number | null;

  @Column("int", { name: "Rule_Trinhky", nullable: true })
  ruleTrinhky: number | null;

  @Column("int", { name: "Rule_TraQD", nullable: true })
  ruleTraQd: number | null;
}
