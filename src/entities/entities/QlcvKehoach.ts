import {
  Column,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { QlcvKehoachChiTiet } from "./QlcvKehoachChiTiet";

@Index("PK_QLCV_Kehoach", ["idKehoach"], { unique: true })
@Entity("QLCV_Kehoach", { schema: "dbo" })
export class QlcvKehoach {
  @PrimaryGeneratedColumn({ type: "bigint", name: "IdKehoach" })
  idKehoach: string;

  @Column("nvarchar", { name: "TenKehoach", nullable: true, length: 255 })
  tenKehoach: string | null;

  @Column("int", { name: "Nam" })
  nam: number;

  @Column("varchar", { name: "Madonvi", length: 15 })
  madonvi: string;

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

  @OneToMany(
    () => QlcvKehoachChiTiet,
    (qlcvKehoachChiTiet) => qlcvKehoachChiTiet.idKehoach2
  )
  qlcvKehoachChiTiets: QlcvKehoachChiTiet[];
}
