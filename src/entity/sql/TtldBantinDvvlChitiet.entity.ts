import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { TtldBantinDvvl } from './TtldBantinDvvl.entity';

@Index('PK_ttldBantinDVVLChitiet', ['idBantin', 'id'], { unique: true })
@Entity('ttldBantinDVVLChitiet', { schema: 'dbo' })
export class TtldBantinDvvlChitiet {
  @Column('bigint', { primary: true, name: 'IdBantin' })
  idBantin: string;

  @Column('int', { primary: true, name: 'Id' })
  id: number;

  @Column('int', { name: 'IdNhom' })
  idNhom: number;

  @Column('nvarchar', { name: 'Chitieu', nullable: true, length: 255 })
  chitieu: string | null;

  @Column('nvarchar', { name: 'Donvi', nullable: true, length: 50 })
  donvi: string | null;

  @Column('numeric', {
    name: 'Series01',
    nullable: true,
    precision: 18,
    scale: 2,
  })
  series01: number | null;

  @Column('numeric', {
    name: 'Series02',
    nullable: true,
    precision: 18,
    scale: 2,
  })
  series02: number | null;

  @Column('numeric', {
    name: 'Series03',
    nullable: true,
    precision: 18,
    scale: 2,
  })
  series03: number | null;

  @Column('numeric', {
    name: 'Series04',
    nullable: true,
    precision: 18,
    scale: 2,
  })
  series04: number | null;

  @Column('numeric', {
    name: 'Series05',
    nullable: true,
    precision: 18,
    scale: 2,
  })
  series05: number | null;

  @Column('bit', { name: 'Status' })
  status: boolean;

  @ManyToOne(
    () => TtldBantinDvvl,
    (ttldBantinDvvl) => ttldBantinDvvl.ttldBantinDvvlChitiets,
    { onDelete: 'CASCADE', onUpdate: 'CASCADE' },
  )
  @JoinColumn([{ name: 'IdBantin', referencedColumnName: 'idBantin' }])
  idBantin2: TtldBantinDvvl;
}
