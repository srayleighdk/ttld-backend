import { Column, Entity, Index, JoinColumn, OneToOne } from 'typeorm';
import { TblDmNoiDaotao } from './TblDmNoiDaotao.entity';

@Index('PK_bhtnKhoadaotao', ['idKhoadaotao'], { unique: true })
@Entity('bhtnKhoadaotao', { schema: 'dbo' })
export class BhtnKhoadaotao {
  @Column('int', { primary: true, name: 'IdKhoadaotao' })
  idKhoadaotao: number;

  @Column('int', { name: 'Idcosodaotao', nullable: true })
  idcosodaotao: number | null;

  @Column('nvarchar', { name: 'Name', nullable: true, length: 1000 })
  name: string | null;

  @Column('uniqueidentifier', { name: 'IDBhtn' })
  idBhtn: string;

  @Column('float', { name: 'Hocphi', nullable: true, precision: 53 })
  hocphi: number | null;

  @Column('float', { name: 'Sothangdaotao', nullable: true, precision: 53 })
  sothangdaotao: number | null;

  @Column('int', { name: 'DisplayOrder', nullable: true })
  displayOrder: number | null;

  @Column('bit', { name: 'Status', nullable: true })
  status: boolean | null;

  @Column('int', { name: 'PortalID', nullable: true })
  portalId: number | null;

  @Column('datetime', { name: 'Updated', nullable: true })
  updated: Date | null;

  @Column('bit', { name: 'IsDeleted', nullable: true })
  isDeleted: boolean | null;

  @OneToOne(
    () => TblDmNoiDaotao,
    (tblDmNoiDaotao) => tblDmNoiDaotao.bhtnKhoadaotao,
    { onDelete: 'CASCADE', onUpdate: 'CASCADE' },
  )
  @JoinColumn([{ name: 'IdKhoadaotao', referencedColumnName: 'id' }])
  idKhoadaotao2: TblDmNoiDaotao;
}
