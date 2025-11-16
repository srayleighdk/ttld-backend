import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { TtldDmNhomsolieu } from './TtldDmNhomsolieu.entity';

@Index('PK_ttldBangSolieu', ['id'], { unique: true })
@Entity('ttldBangSolieu', { schema: 'dbo' })
export class TtldBangSolieu {
  @Column('int', { primary: true, name: 'Id' })
  id: number;

  @Column('nvarchar', { name: 'Chitieu', nullable: true, length: 255 })
  chitieu: string | null;

  @Column('nvarchar', { name: 'Donvitinh', nullable: true, length: 50 })
  donvitinh: string | null;

  @Column('bit', { name: 'Status' })
  status: boolean;

  @ManyToOne(
    () => TtldDmNhomsolieu,
    (ttldDmNhomsolieu) => ttldDmNhomsolieu.ttldBangSolieus,
    { onDelete: 'CASCADE', onUpdate: 'CASCADE' },
  )
  @JoinColumn([{ name: 'IdNhom', referencedColumnName: 'idNhom' }])
  idNhom: TtldDmNhomsolieu;
}
