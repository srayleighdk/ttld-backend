import {
  Column,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { TblM05Info } from "./TblM05Info";
import { TblM05solieu } from "./TblM05solieu";

@Index("PK_tblM05PLIN23", ["idPhieu"], { unique: true })
@Entity("tblM05PLIN23", { schema: "dbo" })
export class TblM05Plin23 {
  @PrimaryGeneratedColumn({ type: "bigint", name: "IdPhieu" })
  idPhieu: string;

  @Column("varchar", { name: "Maphieu", length: 20 })
  maphieu: string;

  @Column("datetime", { name: "Ngay", default: () => "getdate()" })
  ngay: Date;

  @Column("int", { name: "Thang" })
  thang: number;

  @Column("int", { name: "Nam" })
  nam: number;

  @Column("int", { name: "Kybaocao" })
  kybaocao: number;

  @Column("int", { name: "DotBaocao" })
  dotBaocao: number;

  @Column("int", { name: "Quybaocao" })
  quybaocao: number;

  @Column("nvarchar", { name: "Tieude", nullable: true, length: 255 })
  tieude: string | null;

  @Column("nvarchar", { name: "Noinhan", nullable: true, length: 500 })
  noinhan: string | null;

  @Column("nvarchar", { name: "Thongtinchung", nullable: true })
  thongtinchung: string | null;

  @Column("nvarchar", { name: "Ketquathuthap", nullable: true })
  ketquathuthap: string | null;

  @Column("nvarchar", { name: "Ketquakhac", nullable: true })
  ketquakhac: string | null;

  @Column("nvarchar", { name: "Danhgia", nullable: true })
  danhgia: string | null;

  @Column("nvarchar", { name: "DexuatkienNghi", nullable: true })
  dexuatkienNghi: string | null;

  @Column("varchar", {
    name: "CreateBy",
    length: 50,
    default: () => "'System'",
  })
  createBy: string;

  @Column("datetime", { name: "CreateDate", default: () => "getdate()" })
  createDate: Date;

  @Column("varchar", {
    name: "ModifyBy",
    length: 50,
    default: () => "'System'",
  })
  modifyBy: string;

  @Column("datetime", { name: "ModifyDate", default: () => "getdate()" })
  modifyDate: Date;

  @Column("bit", { name: "Status", default: () => "(0)" })
  status: boolean;

  @Column("varchar", { name: "UserDuyetTP", nullable: true, length: 50 })
  userDuyetTp: string | null;

  @Column("datetime", { name: "NgayduyetTP", nullable: true })
  ngayduyetTp: Date | null;

  @Column("varchar", { name: "UserDuyetLD", nullable: true, length: 20 })
  userDuyetLd: string | null;

  @Column("datetime", { name: "NgayduyetLD", nullable: true })
  ngayduyetLd: Date | null;

  @Column("varchar", { name: "UserDuyetSo", nullable: true, length: 50 })
  userDuyetSo: string | null;

  @Column("datetime", { name: "NgayduyetSo", nullable: true })
  ngayduyetSo: Date | null;

  @Column("bit", { name: "IsLocked" })
  isLocked: boolean;

  @OneToMany(() => TblM05Info, (tblM05Info) => tblM05Info.idphieu2)
  tblM05Infos: TblM05Info[];

  @OneToMany(() => TblM05solieu, (tblM05solieu) => tblM05solieu.idphieu2)
  tblM05solieus: TblM05solieu[];
}
