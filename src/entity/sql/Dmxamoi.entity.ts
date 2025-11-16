import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { Dmtinhmoi } from './Dmtinhmoi.entity';
import { TblDmThon } from './TblDmThon.entity';

@Index('PK_dmxamoi', ['id'], { unique: true })
@Entity('dmxamoi', { schema: 'dbo' })
export class Dmxamoi {
  @Column('int', { primary: true, name: 'Id' })
  id: number;

  @Column('varchar', { name: 'Code', length: 8 })
  code: string;

  @Column('nvarchar', { name: 'Ten', nullable: true, length: 255 })
  ten: string | null;

  @Column('varchar', { name: 'Oldcode', nullable: true, length: 255 })
  oldcode: string | null;

  @Column('int', { name: 'IdKhuVuc', nullable: true })
  idKhuVuc: number | null;

  @Column('bit', { name: 'Status', default: () => '(0)' })
  status: boolean;

  @Column('bit', { name: 'Activate', default: () => '(0)' })
  activate: boolean;

  @ManyToOne(() => Dmtinhmoi, (dmtinhmoi) => dmtinhmoi.dmxamois, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  @JoinColumn([{ name: 'IdTinh', referencedColumnName: 'id' }])
  idTinh: Dmtinhmoi;

  @OneToMany(() => TblDmThon, (tblDmThon) => tblDmThon.idxa)
  tblDmThons: TblDmThon[];
}
