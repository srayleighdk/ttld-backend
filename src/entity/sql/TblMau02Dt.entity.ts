import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { TblMau02Tt11 } from './TblMau02Tt11.entity';

@Index('PK_tblMau02DT', ['id', 'idphieu'], { unique: true })
@Entity('tblMau02DT', { schema: 'dbo' })
export class TblMau02Dt {
  @Column('int', { primary: true, name: 'Id' })
  id: number;

  @Column('bigint', { primary: true, name: 'Idphieu' })
  idphieu: string;

  @Column('nvarchar', { name: 'Noidaotao', nullable: true, length: 255 })
  noidaotao: string | null;

  @Column('nvarchar', { name: 'Chuyennganh', nullable: true, length: 255 })
  chuyennganh: string | null;

  @Column('nvarchar', { name: 'Trinhdo', nullable: true, length: 50 })
  trinhdo: string | null;

  @Column('datetime', { name: 'tungay', nullable: true })
  tungay: Date | null;

  @Column('datetime', { name: 'denngay', nullable: true })
  denngay: Date | null;

  @Column('bit', { name: 'Status', nullable: true })
  status: boolean | null;

  @ManyToOne(() => TblMau02Tt11, (tblMau02Tt11) => tblMau02Tt11.tblMau02Dts, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  @JoinColumn([{ name: 'Idphieu', referencedColumnName: 'idphieu' }])
  idphieu2: TblMau02Tt11;
}
