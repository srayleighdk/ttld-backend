import {
  Column,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { ZaloMember } from "./ZaloMember";

@Index("PK_ZaloGroup", ["id"], { unique: true })
@Entity("ZaloGroup", { schema: "dbo" })
export class ZaloGroup {
  @PrimaryGeneratedColumn({ type: "int", name: "Id" })
  id: number;

  @Column("nvarchar", { name: "GroupName", nullable: true, length: 255 })
  groupName: string | null;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;

  @Column("datetime", { name: "CreatedDate", default: () => "getdate()" })
  createdDate: Date;

  @Column("varchar", {
    name: "CreatedBy",
    length: 50,
    default: () => "'system'",
  })
  createdBy: string;

  @Column("datetime", { name: "ModifiredDate", default: () => "getdate()" })
  modifiredDate: Date;

  @Column("varchar", {
    name: "ModifiredBy",
    length: 50,
    default: () => "'system'",
  })
  modifiredBy: string;

  @OneToMany(() => ZaloMember, (zaloMember) => zaloMember.group)
  zaloMembers: ZaloMember[];
}
