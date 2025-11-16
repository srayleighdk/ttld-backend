import { Column, Entity, Index, JoinColumn, OneToOne } from "typeorm";
import { TbUser } from "./TbUser";

@Index("PK_tbUserOption", ["idUser"], { unique: true })
@Index("Uk_tbUserOption_UserName", ["userName"], { unique: true })
@Entity("tbUserOption", { schema: "dbo" })
export class TbUserOption {
  @Column("bigint", { primary: true, name: "IdUser" })
  idUser: string;

  @Column("varchar", { name: "UserName", unique: true, length: 50 })
  userName: string;

  @Column("bit", { name: "thongke", nullable: true, default: () => "(0)" })
  thongke: boolean | null;

  @Column("bit", { name: "baocao", nullable: true, default: () => "(0)" })
  baocao: boolean | null;

  @Column("bit", { name: "LedMark", nullable: true, default: () => "(0)" })
  ledMark: boolean | null;

  @Column("bit", { name: "LedJob", nullable: true, default: () => "(0)" })
  ledJob: boolean | null;

  @Column("bit", { name: "QrCode", nullable: true, default: () => "(0)" })
  qrCode: boolean | null;

  @Column("bit", { name: "ShowName", nullable: true, default: () => "(0)" })
  showName: boolean | null;

  @Column("bit", { name: "AutoSyn", nullable: true })
  autoSyn: boolean | null;

  @Column("int", { name: "Autologout", default: () => "(5)" })
  autologout: number;

  @Column("int", { name: "idDottuoi", nullable: true })
  idDottuoi: number | null;

  @Column("bit", { name: "chanccccd", nullable: true, default: () => "(0)" })
  chanccccd: boolean | null;

  @Column("bit", { name: "chansdt", nullable: true, default: () => "(0)" })
  chansdt: boolean | null;

  @Column("bit", { name: "chanmaphieu", nullable: true, default: () => "(0)" })
  chanmaphieu: boolean | null;

  @Column("bit", { name: "chanmadn", nullable: true, default: () => "(0)" })
  chanmadn: boolean | null;

  @Column("bit", { name: "OtherEdit", nullable: true })
  otherEdit: boolean | null;

  @Column("bit", { name: "OnlyCapnghe", nullable: true })
  onlyCapnghe: boolean | null;

  @Column("int", { name: "IdStatusVieclam", nullable: true })
  idStatusVieclam: number | null;

  @Column("varchar", { name: "NoiLVTinh", nullable: true, length: 2 })
  noiLvTinh: string | null;

  @Column("int", { name: "NoiLVKCN", nullable: true })
  noiLvkcn: number | null;

  @Column("bit", { name: "ShowExport", nullable: true, default: () => "(0)" })
  showExport: boolean | null;

  @Column("nvarchar", { name: "Zalopath", nullable: true, length: 255 })
  zalopath: string | null;

  @Column("bit", { name: "IsNewAddress", nullable: true, default: () => "(0)" })
  isNewAddress: boolean | null;

  @OneToOne(() => TbUser, (tbUser) => tbUser.tbUserOption, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "IdUser", referencedColumnName: "idUser" }])
  idUser2: TbUser;
}
