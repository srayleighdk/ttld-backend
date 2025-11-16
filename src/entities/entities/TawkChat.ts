import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("PK_TawkChat", ["id"], { unique: true })
@Entity("TawkChat", { schema: "dbo" })
export class TawkChat {
  @PrimaryGeneratedColumn({ type: "int", name: "Id" })
  id: number;

  @Column("nvarchar", { name: "VisitorName", nullable: true, length: 255 })
  visitorName: string | null;

  @Column("nvarchar", { name: "VisitorEmail", nullable: true, length: 255 })
  visitorEmail: string | null;

  @Column("nvarchar", { name: "ChatLog", nullable: true })
  chatLog: string | null;

  @Column("datetime", { name: "CreatedAt", nullable: true })
  createdAt: Date | null;
}
