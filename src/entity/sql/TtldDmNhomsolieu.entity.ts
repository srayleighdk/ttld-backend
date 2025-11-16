import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { TtldBangSolieu } from './TtldBangSolieu.entity';
import { TtldDmloaibantin } from './TtldDmloaibantin.entity';

@Index('PK_ttldDmNhomsolieu', ['idNhom'], { unique: true })
@Entity('ttldDmNhomsolieu', { schema: 'dbo' })
export class TtldDmNhomsolieu {
  @Column('int', { primary: true, name: 'IdNhom' })
  idNhom: number;

  @Column('nvarchar', { name: 'Tieude', nullable: true, length: 255 })
  tieude: string | null;

  @Column('int', { name: 'Socot' })
  socot: number;

  @Column('int', { name: 'DisplayOrder' })
  displayOrder: number;

  @Column('varchar', { name: 'ChartType', nullable: true, length: 20 })
  chartType: string | null;

  @Column('varchar', { name: 'bgnColor', nullable: true, length: 20 })
  bgnColor: string | null;

  @Column('bit', { name: 'Status' })
  status: boolean;

  @OneToMany(() => TtldBangSolieu, (ttldBangSolieu) => ttldBangSolieu.idNhom)
  ttldBangSolieus: TtldBangSolieu[];

  @ManyToOne(
    () => TtldDmloaibantin,
    (ttldDmloaibantin) => ttldDmloaibantin.ttldDmNhomsolieus,
    { onDelete: 'CASCADE', onUpdate: 'CASCADE' },
  )
  @JoinColumn([{ name: 'IdLoaiBantin', referencedColumnName: 'idLoaiBantin' }])
  idLoaiBantin: TtldDmloaibantin;
}
