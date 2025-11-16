import { Column, Entity, Index } from "typeorm";

@Index("PK_tblDmLedTivi", ["id"], { unique: true })
@Entity("tblDmLedTivi", { schema: "dbo" })
export class TblDmLedTivi {
  @Column("int", { primary: true, name: "Id" })
  id: number;

  @Column("nvarchar", { name: "Ten", nullable: true, length: 50 })
  ten: string | null;

  @Column("varchar", { name: "IpAdress", nullable: true, length: 255 })
  ipAdress: string | null;

  @Column("int", { name: "FormName", nullable: true })
  formName: number | null;

  @Column("nvarchar", { name: "Url", nullable: true, length: 255 })
  url: string | null;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;

  @Column("bit", { name: "Show", default: () => "(0)" })
  show: boolean;
}
