import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { TbUser } from "./TbUser";

@Index("PK_tbUserVetinh", ["idUser", "idVetinh"], { unique: true })
@Entity("tbUserVetinh", { schema: "dbo" })
export class TbUserVetinh {
  @Column("bigint", { primary: true, name: "IdUser" })
  idUser: string;

  @Column("varchar", { name: "UserName", length: 50 })
  userName: string;

  @Column("uniqueidentifier", { primary: true, name: "IdVetinh" })
  idVetinh: string;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;

  @Column("bit", { name: "IsDefault", default: () => "(0)" })
  isDefault: boolean;

  @ManyToOne(() => TbUser, (tbUser) => tbUser.tbUserVetinhs, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "IdUser", referencedColumnName: "idUser" }])
  idUser2: TbUser;
}
