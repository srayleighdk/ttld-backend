import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("PK_tbLienhe", ["idContact"], { unique: true })
@Entity("tbLienhe", { schema: "dbo" })
export class TbLienhe {
  @PrimaryGeneratedColumn({ type: "int", name: "IdContact" })
  idContact: number;

  @Column("nvarchar", { name: "Hoten", length: 50 })
  hoten: string;

  @Column("varchar", { name: "Phone", nullable: true, length: 50 })
  phone: string | null;

  @Column("varchar", { name: "Email", length: 255 })
  email: string;

  @Column("nvarchar", { name: "Noidung", nullable: true, length: 500 })
  noidung: string | null;

  @Column("nvarchar", { name: "Anwser", nullable: true })
  anwser: string | null;

  @Column("bit", { name: "Status", default: () => "(1)" })
  status: boolean;

  @Column("bit", { name: "Reply", default: () => "(0)" })
  reply: boolean;

  @Column("datetime", { name: "CreatedDate", default: () => "getdate()" })
  createdDate: Date;

  @Column("varchar", {
    name: "CreatedBy",
    nullable: true,
    length: 50,
    default: () => "'System'",
  })
  createdBy: string | null;

  @Column("datetime", { name: "ModifiredDate", default: () => "getdate()" })
  modifiredDate: Date;

  @Column("nvarchar", {
    name: "ModifiredBy",
    nullable: true,
    length: 50,
    default: () => "N'System'",
  })
  modifiredBy: string | null;
}
