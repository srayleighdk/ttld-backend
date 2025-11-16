import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { TblM05Plin23 } from './TblM05Plin23.entity';

@Index('PK_tblM05solieu', ['id', 'idphieu'], { unique: true })
@Entity('tblM05solieu', { schema: 'dbo' })
export class TblM05solieu {
  @Column('int', { primary: true, name: 'Id' })
  id: number;

  @Column('bigint', { primary: true, name: 'Idphieu' })
  idphieu: string;

  @Column('int', { name: 'DisplayOrder' })
  displayOrder: number;

  @Column('varchar', { name: 'Thutu', nullable: true, length: 10 })
  thutu: string | null;

  @Column('nvarchar', { name: 'Chitieu', nullable: true, length: 255 })
  chitieu: string | null;

  @Column('nvarchar', { name: 'Donvi', nullable: true, length: 50 })
  donvi: string | null;

  @Column('int', { name: 'kehoach', default: () => '(0)' })
  kehoach: number;

  @Column('int', { name: 'Kytruoc', default: () => '(0)' })
  kytruoc: number;

  @Column('int', { name: 'Kybaocao', default: () => '(0)' })
  kybaocao: number;

  @Column('bit', { name: 'Status', nullable: true, default: () => '(0)' })
  status: boolean | null;

  @ManyToOne(() => TblM05Plin23, (tblM05Plin23) => tblM05Plin23.tblM05solieus, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  @JoinColumn([{ name: 'Idphieu', referencedColumnName: 'idPhieu' }])
  idphieu2: TblM05Plin23;
}
