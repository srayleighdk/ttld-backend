import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { Dmxamoi } from './Dmxamoi.entity';

@Index('PK_tblDmThon', ['ma'], { unique: true })
@Entity('tblDmThon', { schema: 'dbo' })
export class TblDmThon {
  @Column('int', { name: 'sott' })
  sott: number;

  @Column('varchar', { primary: true, name: 'ma', length: 12 })
  ma: string;

  @Column('nvarchar', { name: 'ten', nullable: true, length: 50 })
  ten: string | null;

  @Column('nvarchar', { name: 'tenchitiet', nullable: true, length: 255 })
  tenchitiet: string | null;

  @Column('varchar', { name: 'maxa', length: 8 })
  maxa: string;

  @Column('bit', { name: 'show', nullable: true })
  show: boolean | null;

  @ManyToOne(() => Dmxamoi, (dmxamoi) => dmxamoi.tblDmThons, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  @JoinColumn([{ name: 'Idxa', referencedColumnName: 'id' }])
  idxa: Dmxamoi;
}
