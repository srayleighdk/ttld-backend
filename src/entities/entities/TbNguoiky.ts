import { Column, Entity, Index } from "typeorm";

@Index("PK_tbNguoiky", ["idUser"], { unique: true })
@Index("Uk_tbNguoiky_UserName", ["userName"], { unique: true })
@Entity("tbNguoiky", { schema: "dbo" })
export class TbNguoiky {
  @Column("bigint", { primary: true, name: "IdUser" })
  idUser: string;

  @Column("varchar", { name: "UserName", unique: true, length: 50 })
  userName: string;

  @Column("varchar", { name: "Manv", nullable: true, length: 15 })
  manv: string | null;

  @Column("nvarchar", { name: "Hoten", nullable: true, length: 50 })
  hoten: string | null;

  @Column("nvarchar", { name: "Chucvu", nullable: true, length: 50 })
  chucvu: string | null;

  @Column("nvarchar", { name: "Chukyso", nullable: true })
  chukyso: string | null;

  @Column("image", { name: "ChukyImg", nullable: true })
  chukyImg: Buffer | null;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;
}
