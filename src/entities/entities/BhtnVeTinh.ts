import { Column, Entity, Index, OneToMany } from "typeorm";
import { TblDmVetinhXa } from "./TblDmVetinhXa";

@Index("PK_bhtnVeTinh", ["id"], { unique: true })
@Entity("bhtnVeTinh", { schema: "dbo" })
export class BhtnVeTinh {
  @Column("uniqueidentifier", { primary: true, name: "ID" })
  id: string;

  @Column("uniqueidentifier", { name: "ParentID", nullable: true })
  parentId: string | null;

  @Column("nvarchar", { name: "Name", nullable: true, length: 500 })
  name: string | null;

  @Column("nvarchar", { name: "Code", nullable: true, length: 250 })
  code: string | null;

  @Column("int", { name: "Orders", nullable: true })
  orders: number | null;

  @Column("bit", { name: "Status", nullable: true })
  status: boolean | null;

  @Column("int", { name: "PortalID", nullable: true })
  portalId: number | null;

  @Column("int", { name: "IDTinhThanhPho", nullable: true })
  idTinhThanhPho: number | null;

  @Column("nvarchar", { name: "Address", nullable: true, length: 500 })
  address: string | null;

  @Column("nvarchar", { name: "PhoneNumber", nullable: true, length: 200 })
  phoneNumber: string | null;

  @Column("datetime", { name: "Updated", nullable: true })
  updated: Date | null;

  @Column("bit", { name: "IsDeleted", nullable: true })
  isDeleted: boolean | null;

  @Column("nvarchar", { name: "Email", nullable: true, length: 255 })
  email: string | null;

  @Column("varchar", { name: "IdDonvi", nullable: true, length: 15 })
  idDonvi: string | null;

  @Column("int", { name: "IdHuyen", nullable: true })
  idHuyen: number | null;

  @Column("int", { name: "IdXa", nullable: true })
  idXa: number | null;

  @Column("int", { name: "IdTinhMoi", default: () => "(0)" })
  idTinhMoi: number;

  @Column("int", { name: "IdxaMoi", default: () => "(0)" })
  idxaMoi: number;

  @Column("bit", { name: "ShowWeb", nullable: true, default: () => "(0)" })
  showWeb: boolean | null;

  @Column("datetime", { name: "ExpireDate", default: () => "getdate()" })
  expireDate: Date;

  @OneToMany(() => TblDmVetinhXa, (tblDmVetinhXa) => tblDmVetinhXa.idVetinh2)
  tblDmVetinhXas: TblDmVetinhXa[];
}
