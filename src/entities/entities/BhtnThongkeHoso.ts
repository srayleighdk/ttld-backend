import { Column, Entity, Index } from "typeorm";

@Index("PK_bhtnThongkeHoso", ["id"], { unique: true })
@Entity("bhtnThongkeHoso", { schema: "dbo" })
export class BhtnThongkeHoso {
  @Column("bigint", { primary: true, name: "Id" })
  id: string;

  @Column("datetime", { name: "Ngay" })
  ngay: Date;

  @Column("uniqueidentifier", { name: "IdVetinh" })
  idVetinh: string;

  @Column("int", { name: "IdUser" })
  idUser: number;

  @Column("int", { name: "TiepnhanBH", nullable: true })
  tiepnhanBh: number | null;

  @Column("int", { name: "QDhuongBH", nullable: true })
  qDhuongBh: number | null;

  @Column("int", { name: "QDhuongHuyBH", nullable: true })
  qDhuongHuyBh: number | null;

  @Column("int", { name: "QDThuhoiBH", nullable: true })
  qdThuhoiBh: number | null;

  @Column("int", { name: "QDTieptuc", nullable: true })
  qdTieptuc: number | null;

  @Column("int", { name: "QDChamdut", nullable: true })
  qdChamdut: number | null;

  @Column("int", { name: "QDBaoluu", nullable: true })
  qdBaoluu: number | null;

  @Column("int", { name: "QDMotlan", nullable: true })
  qdMotlan: number | null;

  @Column("int", { name: "TiepnhanGTVL", nullable: true })
  tiepnhanGtvl: number | null;

  @Column("int", { name: "TiepnhanHocnghe", nullable: true })
  tiepnhanHocnghe: number | null;

  @Column("int", { name: "QDhocnghe", nullable: true })
  qDhocnghe: number | null;

  @Column("int", { name: "QDHuyhocnghe", nullable: true })
  qdHuyhocnghe: number | null;

  @Column("int", { name: "QDThuhoihocnghe", nullable: true })
  qdThuhoihocnghe: number | null;
}
