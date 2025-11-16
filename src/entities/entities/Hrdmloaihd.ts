import { Column, Entity, Index, OneToMany } from "typeorm";
import { HrHopdong } from "./HrHopdong";

@Index("PK_hrdmloaihd", ["id"], { unique: true })
@Entity("hrdmloaihd", { schema: "dbo" })
export class Hrdmloaihd {
  @Column("int", { primary: true, name: "Id" })
  id: number;

  @Column("varchar", { name: "Maloai", length: 5 })
  maloai: string;

  @Column("nvarchar", { name: "Ten", nullable: true, length: 255 })
  ten: string | null;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;

  @Column("varchar", { name: "Filemau", nullable: true, length: 255 })
  filemau: string | null;

  @OneToMany(() => HrHopdong, (hrHopdong) => hrHopdong.idloaihd)
  hrHopdongs: HrHopdong[];
}
