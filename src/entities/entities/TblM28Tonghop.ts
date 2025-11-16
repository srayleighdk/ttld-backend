import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("PK_tblM28Tonghop", ["id"], { unique: true })
@Entity("tblM28Tonghop", { schema: "dbo" })
export class TblM28Tonghop {
  @PrimaryGeneratedColumn({ type: "bigint", name: "Id" })
  id: string;

  @Column("int", { name: "IdLoaiBK" })
  idLoaiBk: number;

  @Column("bigint", { name: "IdDN" })
  idDn: string;

  @Column("datetime", { name: "Ngay" })
  ngay: Date;

  @Column("int", { name: "DisplayOrder" })
  displayOrder: number;

  @Column("int", { name: "Tongso", nullable: true })
  tongso: number | null;

  @Column("int", { name: "TongsoNu", nullable: true })
  tongsoNu: number | null;

  @Column("int", { name: "Chuaquadaotao", nullable: true })
  chuaquadaotao: number | null;

  @Column("int", { name: "CMKTKhongbang", nullable: true })
  cmktKhongbang: number | null;

  @Column("int", { name: "Daotaoduoi3thang", nullable: true })
  daotaoduoi3thang: number | null;

  @Column("int", { name: "Socapnghe", nullable: true })
  socapnghe: number | null;

  @Column("int", { name: "Trungcap", nullable: true })
  trungcap: number | null;

  @Column("int", { name: "Caodang", nullable: true })
  caodang: number | null;

  @Column("int", { name: "Daihoc", nullable: true })
  daihoc: number | null;

  @Column("int", { name: "Thacsy", nullable: true })
  thacsy: number | null;

  @Column("int", { name: "Tiensy", nullable: true })
  tiensy: number | null;

  @Column("int", { name: "Khac", nullable: true })
  khac: number | null;

  @Column("int", { name: "hdkxd", nullable: true })
  hdkxd: number | null;

  @Column("int", { name: "hdt12t", nullable: true })
  hdt12t: number | null;

  @Column("int", { name: "hdd12t", nullable: true })
  hdd12t: number | null;

  @Column("int", { name: "hd3t", nullable: true })
  hd3t: number | null;

  @Column("int", { name: "bhtn", nullable: true })
  bhtn: number | null;

  @Column("bit", { name: "Status", nullable: true })
  status: boolean | null;

  @Column("varchar", { name: "NamThang", nullable: true, length: 60 })
  namThang: string | null;
}
