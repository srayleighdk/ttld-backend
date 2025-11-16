import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { TtldBantinDvvl } from './TtldBantinDvvl.entity';

@Index('PK_ttldDubaoNghanh', ['idbantin', 'nam', 'manhom'], { unique: true })
@Entity('ttldDubaoNghanh', { schema: 'dbo' })
export class TtldDubaoNghanh {
  @Column('bigint', { primary: true, name: 'Idbantin' })
  idbantin: string;

  @Column('int', { primary: true, name: 'Nam' })
  nam: number;

  @Column('varchar', { primary: true, name: 'Manhom', length: 4 })
  manhom: string;

  @Column('numeric', {
    name: 'MucTDCB',
    nullable: true,
    precision: 18,
    scale: 0,
  })
  mucTdcb: number | null;

  @Column('numeric', {
    name: 'GDPNhom',
    nullable: true,
    precision: 18,
    scale: 4,
  })
  gdpNhom: number | null;

  @Column('numeric', {
    name: 'NCTDGDP',
    nullable: true,
    precision: 18,
    scale: 4,
  })
  nctdgdp: number | null;

  @Column('numeric', {
    name: 'TTRNhom',
    nullable: true,
    precision: 18,
    scale: 4,
  })
  ttrNhom: number | null;

  @Column('numeric', {
    name: 'NCTDNhom',
    nullable: true,
    precision: 18,
    scale: 4,
  })
  nctdNhom: number | null;

  @Column('numeric', {
    name: 'CSNhom',
    nullable: true,
    precision: 18,
    scale: 4,
  })
  csNhom: number | null;

  @Column('numeric', {
    name: 'CSTang',
    nullable: true,
    precision: 18,
    scale: 4,
  })
  csTang: number | null;

  @Column('numeric', {
    name: 'TongNhucau',
    nullable: true,
    precision: 18,
    scale: 0,
  })
  tongNhucau: number | null;

  @Column('int', { name: 'DisplayOrder' })
  displayOrder: number;

  @ManyToOne(
    () => TtldBantinDvvl,
    (ttldBantinDvvl) => ttldBantinDvvl.ttldDubaoNghanhs,
    { onDelete: 'CASCADE', onUpdate: 'CASCADE' },
  )
  @JoinColumn([{ name: 'Idbantin', referencedColumnName: 'idBantin' }])
  idbantin2: TtldBantinDvvl;
}
