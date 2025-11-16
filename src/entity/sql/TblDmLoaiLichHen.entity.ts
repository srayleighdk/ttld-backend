import {
  Column,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { TblDmLichHen } from './TblDmLichHen.entity';

@Index('PK_tblDmLoaiLichHen', ['idLoaiLich'], { unique: true })
@Entity('tblDmLoaiLichHen', { schema: 'dbo' })
export class TblDmLoaiLichHen {
  @PrimaryGeneratedColumn({ type: 'int', name: 'IdLoaiLich' })
  idLoaiLich: number;

  @Column('nvarchar', { name: 'LoaiLichHen', length: 50 })
  loaiLichHen: string;

  @Column('int', { name: 'DisplayOrder' })
  displayOrder: number;

  @Column('bit', { name: 'Status', default: () => '(1)' })
  status: boolean;

  @OneToMany(() => TblDmLichHen, (tblDmLichHen) => tblDmLichHen.idLoaiLich)
  tblDmLichHens: TblDmLichHen[];
}
