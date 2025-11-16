import { Column, Entity, Index } from "typeorm";

@Index("PK_tblTrangthaiDangky", ["dkStatus"], { unique: true })
@Entity("tblTrangthaiDangky", { schema: "dbo" })
export class TblTrangthaiDangky {
  @Column("int", { primary: true, name: "dkStatus" })
  dkStatus: number;

  @Column("nvarchar", { name: "dkName", nullable: true, length: 50 })
  dkName: string | null;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;
}
