import { Column, Entity, Index, OneToMany } from 'typeorm';
import { TtldDmNhomsolieu } from './TtldDmNhomsolieu.entity';

@Index('PK_ttldDmloaibantin', ['idLoaiBantin'], { unique: true })
@Entity('ttldDmloaibantin', { schema: 'dbo' })
export class TtldDmloaibantin {
  @Column('int', { primary: true, name: 'IdLoaiBantin' })
  idLoaiBantin: number;

  @Column('nvarchar', { name: 'TenLoaiBantin', nullable: true, length: 50 })
  tenLoaiBantin: string | null;

  @Column('varchar', { name: 'IdMenu', nullable: true, length: 50 })
  idMenu: string | null;

  @Column('nvarchar', { name: 'Phongxb', nullable: true, length: 255 })
  phongxb: string | null;

  @Column('bit', { name: 'Show', nullable: true })
  show: boolean | null;

  @OneToMany(
    () => TtldDmNhomsolieu,
    (ttldDmNhomsolieu) => ttldDmNhomsolieu.idLoaiBantin,
  )
  ttldDmNhomsolieus: TtldDmNhomsolieu[];
}
