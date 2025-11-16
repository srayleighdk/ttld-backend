import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { TblM02Nd145 } from "./TblM02Nd145";

@Index("PK_tblM02ND145CT", ["idbaocao", "idLhdn"], { unique: true })
@Entity("tblM02ND145CT", { schema: "dbo" })
export class TblM02Nd145Ct {
  @Column("bigint", { primary: true, name: "Idbaocao" })
  idbaocao: string;

  @Column("varchar", { primary: true, name: "IdLHDN", length: 3 })
  idLhdn: string;

  @Column("int", { name: "DisplayOrder" })
  displayOrder: number;

  @Column("int", { name: "Tongso", nullable: true })
  tongso: number | null;

  @Column("int", { name: "Tongsonu", nullable: true })
  tongsonu: number | null;

  @Column("int", { name: "Tong35T", nullable: true })
  tong35T: number | null;

  @Column("int", { name: "TongBHXHBB", nullable: true })
  tongBhxhbb: number | null;

  @Column("int", { name: "TongNhaQL", nullable: true })
  tongNhaQl: number | null;

  @Column("int", { name: "TongCMKTCao", nullable: true })
  tongCmktCao: number | null;

  @Column("int", { name: "TongCMKTTrung", nullable: true })
  tongCmktTrung: number | null;

  @Column("int", { name: "TongCMKTKhac", nullable: true })
  tongCmktKhac: number | null;

  @Column("int", { name: "SoHDLDVothoihan", nullable: true })
  soHdldVothoihan: number | null;

  @Column("int", { name: "SoHDLDCothoihan", nullable: true })
  soHdldCothoihan: number | null;

  @Column("int", { name: "SoHDLDThuviec", nullable: true })
  soHdldThuviec: number | null;

  @Column("nvarchar", { name: "Ghichu", nullable: true, length: 255 })
  ghichu: string | null;

  @Column("bit", { name: "Status" })
  status: boolean;

  @ManyToOne(() => TblM02Nd145, (tblM02Nd145) => tblM02Nd145.tblM02Nd145Cts, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "Idbaocao", referencedColumnName: "idbaocao" }])
  idbaocao2: TblM02Nd145;
}
