import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("PK_ZaloGroupLog", ["id"], { unique: true })
@Entity("ZaloGroupLog", { schema: "dbo" })
export class ZaloGroupLog {
  @PrimaryGeneratedColumn({ type: "bigint", name: "Id" })
  id: string;

  @Column("nvarchar", { name: "GroupName", length: 255 })
  groupName: string;

  @Column("nvarchar", { name: "Member", nullable: true })
  member: string | null;

  @Column("nvarchar", { name: "Message", nullable: true })
  message: string | null;

  @Column("datetime", { name: "CreatedDate", default: () => "getdate()" })
  createdDate: Date;
}
