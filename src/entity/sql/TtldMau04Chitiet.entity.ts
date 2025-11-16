import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { TtldMau04baocao } from './TtldMau04baocao.entity';

@Index('PK_ttldMau04Chitiet', ['id', 'idBaocao'], { unique: true })
@Entity('ttldMau04Chitiet', { schema: 'dbo' })
export class TtldMau04Chitiet {
  @Column('int', { primary: true, name: 'Id' })
  id: number;

  @Column('bigint', { primary: true, name: 'IdBaocao' })
  idBaocao: string;

  @Column('int', { name: 'GroupLevel', nullable: true })
  groupLevel: number | null;

  @Column('nvarchar', { name: 'ThutuLama', nullable: true, length: 10 })
  thutuLama: string | null;

  @Column('nvarchar', { name: 'Chitieu', nullable: true, length: 255 })
  chitieu: string | null;

  @Column('nvarchar', { name: 'Donvitinh', nullable: true, length: 50 })
  donvitinh: string | null;

  @Column('int', { name: 'Kytruoc', nullable: true })
  kytruoc: number | null;

  @Column('int', { name: 'Kybaocao', nullable: true })
  kybaocao: number | null;

  @Column('bit', { name: 'isHeader', nullable: true })
  isHeader: boolean | null;

  @Column('bit', { name: 'isItalic', nullable: true })
  isItalic: boolean | null;

  @Column('bit', { name: 'Status', nullable: true })
  status: boolean | null;

  @ManyToOne(
    () => TtldMau04baocao,
    (ttldMau04baocao) => ttldMau04baocao.ttldMau04Chitiets,
    { onDelete: 'CASCADE', onUpdate: 'CASCADE' },
  )
  @JoinColumn([{ name: 'IdBaocao', referencedColumnName: 'idBaocao' }])
  idBaocao2: TtldMau04baocao;
}
