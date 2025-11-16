import { Column, Entity, Index } from "typeorm";

@Index("PK_tblDmLoaichucdanh", ["idLoai"], { unique: true })
@Entity("tblDmLoaichucdanh", { schema: "dbo" })
export class TblDmLoaichucdanh {
  @Column("int", { primary: true, name: "idLoai" })
  idLoai: number;

  @Column("nvarchar", { name: "Ten", nullable: true, length: 128 })
  ten: string | null;
}
