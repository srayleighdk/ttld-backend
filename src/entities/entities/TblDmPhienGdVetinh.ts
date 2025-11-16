import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { TblDmPhienGiaoDich } from "./TblDmPhienGiaoDich";

@Index("PK_tblDmPhienGDVetinh", ["id"], { unique: true })
@Entity("tblDmPhienGDVetinh", { schema: "dbo" })
export class TblDmPhienGdVetinh {
  @PrimaryGeneratedColumn({ type: "bigint", name: "Id" })
  id: string;

  @Column("uniqueidentifier", { name: "IdVetinh" })
  idVetinh: string;

  @Column("datetime", { name: "ngay" })
  ngay: Date;

  @Column("nvarchar", { name: "Tieude", nullable: true, length: 255 })
  tieude: string | null;

  @Column("nvarchar", { name: "Diadiem", nullable: true, length: 255 })
  diadiem: string | null;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;

  @Column("bit", { name: "isDuyet", default: () => "(0)" })
  isDuyet: boolean;

  @Column("nvarchar", { name: "Ghichu", nullable: true, length: 255 })
  ghichu: string | null;

  @Column("datetime", { name: "CreatedDate", default: () => "getdate()" })
  createdDate: Date;

  @Column("varchar", {
    name: "CreatedBy",
    length: 50,
    default: () => "'System'",
  })
  createdBy: string;

  @Column("datetime", { name: "ModifiredDate", default: () => "getdate()" })
  modifiredDate: Date;

  @Column("varchar", {
    name: "ModifiredBy",
    length: 50,
    default: () => "'System'",
  })
  modifiredBy: string;

  @ManyToOne(
    () => TblDmPhienGiaoDich,
    (tblDmPhienGiaoDich) => tblDmPhienGiaoDich.tblDmPhienGdVetinhs,
    { onDelete: "CASCADE", onUpdate: "CASCADE" }
  )
  @JoinColumn([{ name: "IdPGD", referencedColumnName: "id" }])
  idPgd: TblDmPhienGiaoDich;
}
