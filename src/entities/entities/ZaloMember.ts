import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { ZaloGroup } from "./ZaloGroup";

@Index("PK_ZaloMember", ["id"], { unique: true })
@Entity("ZaloMember", { schema: "dbo" })
export class ZaloMember {
  @PrimaryGeneratedColumn({ type: "int", name: "Id" })
  id: number;

  @Column("bigint", { name: "IdCode" })
  idCode: string;

  @Column("int", { name: "IdType" })
  idType: number;

  @Column("nvarchar", { name: "ZaloName", nullable: true, length: 255 })
  zaloName: string | null;

  @Column("nvarchar", { name: "PhoneNumber", nullable: true, length: 30 })
  phoneNumber: string | null;

  @Column("nvarchar", { name: "FullName", nullable: true, length: 50 })
  fullName: string | null;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;

  @ManyToOne(() => ZaloGroup, (zaloGroup) => zaloGroup.zaloMembers)
  @JoinColumn([{ name: "GroupId", referencedColumnName: "id" }])
  group: ZaloGroup;
}
