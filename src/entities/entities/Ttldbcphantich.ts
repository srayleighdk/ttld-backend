import {
  Column,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Ttldbcphantichchart } from "./Ttldbcphantichchart";
import { Ttldbcphantichdetail } from "./Ttldbcphantichdetail";

@Index("PK_ttlbcphantich", ["idBaocao"], { unique: true })
@Entity("ttldbcphantich", { schema: "dbo" })
export class Ttldbcphantich {
  @PrimaryGeneratedColumn({ type: "bigint", name: "IdBaocao" })
  idBaocao: string;

  @Column("varchar", { name: "Madonvi", length: 15 })
  madonvi: string;

  @Column("int", { name: "Idky" })
  idky: number;

  @Column("int", { name: "Dot", nullable: true })
  dot: number | null;

  @Column("int", { name: "Nam", default: () => "datepart(year,getdate())" })
  nam: number;

  @Column("nvarchar", { name: "Sobc", length: 50 })
  sobc: string;

  @Column("datetime", { name: "Ngaybc", default: () => "getdate()" })
  ngaybc: Date;

  @Column("nvarchar", { name: "Tieudebc", nullable: true, length: 255 })
  tieudebc: string | null;

  @Column("nvarchar", { name: "Noigui", nullable: true, length: 255 })
  noigui: string | null;

  @Column("nvarchar", { name: "Noinhan", nullable: true })
  noinhan: string | null;

  @Column("nvarchar", { name: "Ghichu", nullable: true })
  ghichu: string | null;

  @Column("int", { name: "DisplayOrder" })
  displayOrder: number;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;

  @Column("bit", { name: "Duyet", default: () => "(1)" })
  duyet: boolean;

  @Column("varchar", {
    name: "Nguoiduyet",
    length: 50,
    default: () => "'system'",
  })
  nguoiduyet: string;

  @Column("varchar", { name: "Nguoiky", length: 50, default: () => "'system'" })
  nguoiky: string;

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

  @Column("bit", { name: "Locked", default: () => "(0)" })
  locked: boolean;

  @OneToMany(
    () => Ttldbcphantichchart,
    (ttldbcphantichchart) => ttldbcphantichchart.idBaocao2
  )
  ttldbcphantichcharts: Ttldbcphantichchart[];

  @OneToMany(
    () => Ttldbcphantichdetail,
    (ttldbcphantichdetail) => ttldbcphantichdetail.idBaocao2
  )
  ttldbcphantichdetails: Ttldbcphantichdetail[];
}
